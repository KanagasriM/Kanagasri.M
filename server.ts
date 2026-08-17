import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API Routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Student Analysis & Recommendation Endpoint
app.post("/api/ai/analyze", async (req, res) => {
  try {
    const { student, type } = req.body;

    if (!student) {
      return res.status(400).json({ error: "Student data is required" });
    }

    const prompt = `
You are an expert Senior Academic Advisor and Educational Data Analyst.
Analyze the following student performance profile and generate a detailed academic diagnosis and strategic action plan.

Student Details:
- Name: ${student.name}
- Roll Number: ${student.rollNumber}
- Class/Batch: ${student.classBatch}
- Overall GPA: ${student.overallGpa} / 4.0
- Overall Percentage: ${student.overallPercentage}%
- Overall Attendance: ${student.overallAttendance}%
- Performance Level: ${student.performanceLevel}
- Current Risk Level: ${student.riskLevel}
- Weekly Self-Study Hours: ${student.studyHoursPerWeek} hrs/week
- Assignment Completion Rate: ${student.assignmentCompletionRate}%
- Extracurricular Involvement: ${student.extracurricularHours} hrs/week
- Parent Involvement Level: ${student.parentInvolvement}
- Subject Scores:
${student.subjects.map((s: any) => `  * ${s.subjectName}: Midterm ${s.midtermScore}%, Assignment ${s.assignmentScore}%, Final ${s.finalExamScore}%, Attendance ${s.attendancePercentage}%`).join('\n')}

Provide an objective, constructive academic evaluation structured as JSON matching the schema.
Highlight strengths, key vulnerability areas (especially low attendance or weak subject scores), risk factors, a concrete 3-step action plan, and a predicted performance outcome.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a professional educational data scientist specializing in student performance diagnostics, intervention strategy, and learning analytics.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: {
              type: Type.STRING,
              description: "A concise 2-3 sentence overview of the student's current academic status."
            },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 2-3 key academic or behavioral strengths."
            },
            weaknesses: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 2-3 subject areas or habits requiring attention."
            },
            riskFactors: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Specific risk indicators (e.g. low attendance in math, missing assignments)."
            },
            recommendedActionPlan: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  step: { type: Type.STRING },
                  targetArea: { type: Type.STRING },
                  timeframe: { type: Type.STRING }
                },
                required: ["step", "targetArea", "timeframe"]
              },
              description: "Sequential 3-step action plan for improvement."
            },
            predictedOutcome: {
              type: Type.STRING,
              description: "Expected grade trend and trajectory if recommendations are followed."
            }
          },
          required: ["summary", "strengths", "weaknesses", "riskFactors", "recommendedActionPlan", "predictedOutcome"]
        }
      }
    });

    const jsonText = response.text || "{}";
    const result = JSON.parse(jsonText);
    return res.json({ success: true, report: result });

  } catch (error: any) {
    console.error("Gemini AI Analysis Error:", error);
    return res.status(500).json({
      error: "Failed to generate AI analysis",
      details: error.message || "Unknown error"
    });
  }
});

// Class-wide AI Synthesis Endpoint
app.post("/api/ai/class-summary", async (req, res) => {
  try {
    const { students, batchName } = req.body;

    if (!students || !Array.isArray(students)) {
      return res.status(400).json({ error: "Student array is required" });
    }

    const atRiskList = students.filter((s: any) => s.riskLevel === 'High');
    const avgGpa = (students.reduce((a: number, b: any) => a + b.overallGpa, 0) / students.length).toFixed(2);
    const avgAtt = Math.round(students.reduce((a: number, b: any) => a + b.overallAttendance, 0) / students.length);

    const prompt = `
Analyze the overall performance metrics for batch ${batchName || 'All Batches'}:
- Total Students: ${students.length}
- Average GPA: ${avgGpa} / 4.0
- Average Attendance: ${avgAtt}%
- At-Risk Students Count: ${atRiskList.length}
- At Risk Names/Rolls: ${atRiskList.map((s: any) => `${s.name} (${s.rollNumber}) - GPA: ${s.overallGpa}, Att: ${s.overallAttendance}%`).join(', ')}

Provide class-level pedagogical insights, identifying bottleneck subjects, intervention strategies for at-risk students, and curriculum optimization recommendations.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a university academic dean and curriculum strategist.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            keyObservables: { type: Type.ARRAY, items: { type: Type.STRING } },
            classInterventions: { type: Type.ARRAY, items: { type: Type.STRING } },
            atRiskStrategy: { type: Type.STRING }
          },
          required: ["summary", "keyObservables", "classInterventions", "atRiskStrategy"]
        }
      }
    });

    const jsonText = response.text || "{}";
    const result = JSON.parse(jsonText);
    return res.json({ success: true, report: result });

  } catch (error: any) {
    console.error("Gemini Class Analysis Error:", error);
    return res.status(500).json({
      error: "Failed to generate class AI summary",
      details: error.message || "Unknown error"
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
