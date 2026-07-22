import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // Helper for Gemini AI instance
  const getAiInstance = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("Chưa cấu hình GEMINI_API_KEY trong hệ thống.");
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // API 1: Generate AI Enhanced Prompt for Physics Virtual Lab
  app.post("/api/gemini/generate-prompt", async (req, res) => {
    try {
      const { experiment, config } = req.body;
      if (!experiment) {
        return res.status(400).json({ error: "Thiếu thông tin thí nghiệm." });
      }

      const ai = getAiInstance();
      const prompt = `Bạn là một chuyên gia thiết kế câu lệnh (Prompt Engineer) và chuyên gia giáo dục Vật lý Lớp 8 THCS Việt Nam.
Hãy nâng cấp và tinh chỉnh câu lệnh thí nghiệm ảo dưới đây để đạt chuẩn 100% về mặt sư phạm, cấu trúc lập trình và tính bảo mật tri thức SGK.

[THÔNG TIN THÍ NGHIỆM TỪ SGK KHTN 8]
- Bộ sách: ${experiment.book_series || "Kết nối tri thức với cuộc sống"}
- Chương: ${experiment.chapter_title} (Bài ${experiment.lesson_number}: ${experiment.lesson_title})
- Tên thí nghiệm: ${experiment.experiment_title}
- Mục tiêu: ${experiment.experiment_goal}
- Dụng cụ & Vật liệu: ${(experiment.apparatus || []).concat(experiment.materials || []).join(", ")}
- Các bước thực hiện:
${(experiment.ordered_steps || []).map((s: string, i: number) => `${i + 1}. ${s}`).join("\n")}
- Hiện tượng kỳ vọng: ${experiment.expected_phenomena}
- Cảnh báo an toàn: ${experiment.safety_notes || "Không"}

[CẤU HÌNH TÙY CHỌN]
- Mục đích: ${config?.purpose || "Hình thành kiến thức"}
- Chế độ: ${config?.mode || "Hướng dẫn từng bước"}
- Phong cách hình ảnh: ${config?.visualStyle || "Educational 3D"}
- Âm thanh: ${(config?.audio || []).join(", ")}
- Mức độ hỗ trợ: ${config?.supportLevel || "Gợi ý hình ảnh/mũi tên"}
- Nền tảng đích: ${config?.platform || "Web HTML5/JS"}

Yêu cầu: Hãy trả về tệp văn bản prompt chi tiết, có định dạng rõ ràng 18 mục tiêu chuẩn dành cho AI Coder (Gemini/Claude/GPT), đảm bảo quy tắc KHÓA NGUỒN TRI THỨC SGK KHTN 8 không bị vi phạm.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
      });

      res.json({
        success: true,
        generatedPrompt: response.text || "",
      });
    } catch (error: any) {
      console.error("Error generating prompt:", error);
      res.status(500).json({
        error: error.message || "Lỗi khi tạo câu lệnh qua AI Gemini",
      });
    }
  });

  // API 2: Validate & Audit Prompt against Grade 8 Physics Textbook Standards
  app.post("/api/gemini/validate-prompt", async (req, res) => {
    try {
      const { promptText, experiment } = req.body;
      if (!promptText) {
        return res.status(400).json({ error: "Thiếu nội dung câu lệnh cần kiểm định." });
      }

      const ai = getAiInstance();
      const auditPrompt = `Bạn là Hội đồng kiểm định chất lượng phần mềm giáo dục Vật lý THCS Việt Nam.
Hãy đánh giá câu lệnh thí nghiệm ảo dưới đây dựa trên thang điểm 100 theo 7 tiêu chí:
1. Bám sát SGK & Khóa nguồn tri thức (Tối đa 30 điểm)
2. Chính xác kiến thức Vật lý 8 (Tối đa 25 điểm)
3. Đúng dụng cụ và quy trình (Tối đa 20 điểm)
4. Tính tương tác & Logic (Tối đa 10 điểm)
5. Hình ảnh & Âm thanh (Tối đa 5 điểm)
6. Phù hợp độ tuổi Lớp 8 (Tối đa 5 điểm)
7. An toàn & Cảnh báo (Tối đa 5 điểm)

Mẫu Thí nghiệm tham chiếu:
${experiment ? JSON.stringify(experiment, null, 2) : "SGK KHTN 8"}

Nội dung Câu lệnh cần kiểm định:
"""
${promptText}
"""

Trả về định dạng JSON duy nhất tuân thủ schema sau:
{
  "totalScore": number (0-100),
  "passed": boolean,
  "criteriaScores": {
    "textbookAdherence": { "score": number, "max": 30, "comment": string },
    "physicsAccuracy": { "score": number, "max": 25, "comment": string },
    "apparatusAndSteps": { "score": number, "max": 20, "comment": string },
    "interactionLogic": { "score": number, "max": 10, "comment": string },
    "visualSound": { "score": number, "max": 5, "comment": string },
    "gradeAppropriateness": { "score": number, "max": 5, "comment": string },
    "safetyWarning": { "score": number, "max": 5, "comment": string }
  },
  "summaryNote": string,
  "recommendations": string[]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: auditPrompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              totalScore: { type: Type.NUMBER },
              passed: { type: Type.BOOLEAN },
              criteriaScores: {
                type: Type.OBJECT,
                properties: {
                  textbookAdherence: {
                    type: Type.OBJECT,
                    properties: {
                      score: { type: Type.NUMBER },
                      max: { type: Type.NUMBER },
                      comment: { type: Type.STRING },
                    },
                    required: ["score", "max", "comment"],
                  },
                  physicsAccuracy: {
                    type: Type.OBJECT,
                    properties: {
                      score: { type: Type.NUMBER },
                      max: { type: Type.NUMBER },
                      comment: { type: Type.STRING },
                    },
                    required: ["score", "max", "comment"],
                  },
                  apparatusAndSteps: {
                    type: Type.OBJECT,
                    properties: {
                      score: { type: Type.NUMBER },
                      max: { type: Type.NUMBER },
                      comment: { type: Type.STRING },
                    },
                    required: ["score", "max", "comment"],
                  },
                  interactionLogic: {
                    type: Type.OBJECT,
                    properties: {
                      score: { type: Type.NUMBER },
                      max: { type: Type.NUMBER },
                      comment: { type: Type.STRING },
                    },
                    required: ["score", "max", "comment"],
                  },
                  visualSound: {
                    type: Type.OBJECT,
                    properties: {
                      score: { type: Type.NUMBER },
                      max: { type: Type.NUMBER },
                      comment: { type: Type.STRING },
                    },
                    required: ["score", "max", "comment"],
                  },
                  gradeAppropriateness: {
                    type: Type.OBJECT,
                    properties: {
                      score: { type: Type.NUMBER },
                      max: { type: Type.NUMBER },
                      comment: { type: Type.STRING },
                    },
                    required: ["score", "max", "comment"],
                  },
                  safetyWarning: {
                    type: Type.OBJECT,
                    properties: {
                      score: { type: Type.NUMBER },
                      max: { type: Type.NUMBER },
                      comment: { type: Type.STRING },
                    },
                    required: ["score", "max", "comment"],
                  },
                },
                required: [
                  "textbookAdherence",
                  "physicsAccuracy",
                  "apparatusAndSteps",
                  "interactionLogic",
                  "visualSound",
                  "gradeAppropriateness",
                  "safetyWarning",
                ],
              },
              summaryNote: { type: Type.STRING },
              recommendations: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ["totalScore", "passed", "criteriaScores", "summaryNote", "recommendations"],
          },
        },
      });

      const auditData = JSON.parse(response.text || "{}");
      res.json({ success: true, audit: auditData });
    } catch (error: any) {
      console.error("Error validating prompt:", error);
      res.status(500).json({ error: error.message || "Lỗi khi kiểm định qua Gemini" });
    }
  });

  // API 3: Generate Interactive HTML5 Physics Simulation Code from Prompt
  app.post("/api/gemini/generate-sim-code", async (req, res) => {
    try {
      const { promptText, experimentTitle } = req.body;
      const ai = getAiInstance();

      const systemInstruction = `Bạn là một lập trình viên Front-End Web chuyên về HTML5 Canvas / SVG interactive physics simulations.
Nhiệm vụ của bạn là tạo MỘT TỆP HTML5 HOÀN CHỈNH (Single-file HTML with internal CSS & JS) cho thí nghiệm ảo Vật lý 8.
Yêu cầu:
- Chỉ trả về duy nhất mã HTML nguyên khối bắt đầu bằng <!DOCTYPE html> và kết thúc bằng </html>.
- Đầy đủ nút bấm tương tác (Bắt đầu, Làm lại, Trợ giúp), các hình vẽ trực quan bằng SVG hoặc Canvas HTML5, bảng ghi số liệu thực tế, âm thanh Web Audio API đơn giản, hiệu ứng xanh/đỏ cho thao tác đúng/sai.
- Giao diện đẹp, chuẩn tiếng Việt, trực quan cho học sinh Lớp 8.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: `Hãy lập trình ứng dụng thí nghiệm ảo HTML5 hoàn chỉnh cho bài: "${experimentTitle}" dựa trên câu lệnh chi tiết sau:

${promptText}`,
        config: {
          systemInstruction,
        },
      });

      let rawCode = response.text || "";
      // Strip markdown code fences if present
      rawCode = rawCode.replace(/^```html\s*/i, "").replace(/^```\s*/, "").replace(/```$/, "").trim();

      res.json({ success: true, htmlCode: rawCode });
    } catch (error: any) {
      console.error("Error generating sim code:", error);
      res.status(500).json({ error: error.message || "Lỗi khi tạo mã mô phỏng thí nghiệm." });
    }
  });

  // Serve Vite in dev mode or static files in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Physics 8 Virtual Lab Studio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
