import { useState } from "react";
import api from "../services/api";

export default function Screen() {

  const [candidateName, setCandidateName] =
    useState("");

  const [jobDescription, setJobDescription] =
    useState("");

  const [resume, setResume] =
    useState("");

  const [result, setResult] =
    useState(null);

  const submit = async () => {

    const response =
      await api.post("screen/", {
        candidate_name: candidateName,
        job_description: jobDescription,
        resume: resume,
      });

    setResult(response.data);
  };

  return (
    <div>

      <h2>AI Screening</h2>

      <input
        placeholder="Candidate Name"
        value={candidateName}
        onChange={(e) =>
          setCandidateName(e.target.value)
        }
      />

      <br />

      <textarea
        rows="8"
        placeholder="Job Description"
        value={jobDescription}
        onChange={(e) =>
          setJobDescription(e.target.value)
        }
      />

      <br />

      <textarea
        rows="8"
        placeholder="Resume"
        value={resume}
        onChange={(e) =>
          setResume(e.target.value)
        }
      />

      <br />

      <button onClick={submit}>
        Screen Candidate
      </button>

      {result && (
        <div>

          <h3>
            Score: {result.ai_score}
          </h3>

          <ul>
            {result.ai_reasons.map(
              (reason, index) => (
                <li key={index}>
                  {reason}
                </li>
              )
            )}
          </ul>

        </div>
      )}

    </div>
  );
}