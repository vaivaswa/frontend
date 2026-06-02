import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {

  const [applications, setApplications] =
    useState([]);

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {

    const response =
      await api.get("applications/");

    setApplications(
      response.data.results
    );
  };

  const getColor = (score) => {

    if (score < 5)
      return "red";

    if (score <= 7)
      return "orange";

    return "green";
  };

  return (
    <div>

      <h2>
        Applications Dashboard
      </h2>

      <table border="1">

        <thead>
          <tr>
            <th>Name</th>
            <th>Score</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>

          {applications.map((app) => (
            <tr key={app.id}>

              <td>
                {app.candidate_name}
              </td>

              <td
                style={{
                  color: getColor(
                    app.ai_score
                  ),
                }}
              >
                {app.ai_score}
              </td>

              <td>
                {app.created_at}
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}