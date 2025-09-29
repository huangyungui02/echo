export async function createThought(content: string) {
  const response = await fetch('/api/thought', {
    method: 'POST',
    body: JSON.stringify({ content })
  });
  return response.json();
}
