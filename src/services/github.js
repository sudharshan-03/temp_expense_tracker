const OWNER = "OWNER_NAME";
const REPO = "REPO_NAME";
const FILE_PATH = "expenses.json";

// ⚠️ TEMPORARY (we will secure later)
const TOKEN = "YOUR_GITHUB_TOKEN";

export const getExpensesFromGitHub = async () => {
  const res = await fetch(
    `https://api.github.com/repos/${OWNER}/${REPO}/contents/${FILE_PATH}`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );

  const data = await res.json();

  // Decode base64 content
  const decoded = atob(data.content);
  const json = JSON.parse(decoded);

  return {
    json,
    sha: data.sha,
  };
};

export const updateExpensesInGitHub = async (updatedJson, sha) => {
  const encodedContent = btoa(JSON.stringify(updatedJson, null, 2));

  const res = await fetch(
    `https://api.github.com/repos/${OWNER}/${REPO}/contents/${FILE_PATH}`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: "Update expenses",
        content: encodedContent,
        sha: sha,
      }),
    }
  );

  return await res.json();
};