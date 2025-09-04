export default async function handler(req, res) {
  const { GITHUB_TOKEN } = process.env;

  if (!GITHUB_TOKEN) {
    return res.status(500).json({ error: "GitHub token not set" });
  }

  try {
    const response = await fetch("https://api.github.com/user/repos", {
      method: "POST",
      headers: {
        Authorization: `token ${GITHUB_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: "jaecom-store",
        private: false,
      }),
    });

    const data = await response.json();
    return res.status(200).json({ message: "Repo created", url: data.html_url });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
