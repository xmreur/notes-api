import app from "./server.js";

function bootstrap() {
    const port = parseInt(process.env.PORT || "3000");
    const isHttps = process.env.HTTPS === "true";
    const protocol = isHttps ? "https" : "http";



    app.listen(port, "0.0.0.0", () => {
        console.log(`Server is running on ${protocol}://localhost:${port}`);
    });
}

bootstrap();