# Deploying AI Resume Builder to Vercel

Since the project is already initialized with Git and configured for Vercel, you can deploy it easily using the Vercel CLI.

1.  **Open your terminal** in the project folder:
    ```powershell
    cd "c:\Users\sumitaa\Downloads\AI resume builder"
    ```

2.  **Run the deployment command**:
    ```powershell
    npx vercel
    ```

3.  **Follow the prompts**:
    -   **Set up and deploy?**: `y`
    -   **Which scope?**: Select your team/personal account.
    -   **Link to existing project?**: `n`
    -   **Project Name**: `ai-resume-builder` (or accept default)
    -   **In which directory is your code located?**: `./` (accept default)
    -   **Want to modify these settings?**: `n` (defaults are fine)

4.  **Wait for deployment**:
    -   Vercel will build and deploy your site.
    -   Once complete, it will provide a **Production** URL (e.g., `https://ai-resume-builder-xyz.vercel.app`).

### Production Deployment
To deploy changes to production later:
```powershell
npx vercel --prod
```
