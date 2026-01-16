
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { Heart, Droplet, Mail, Lock, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            setLoading(false);

            if (email === "admin@bloodlink.com" && password === "admin") {
                toast.success("Welcome Admin!", {
                    description: "Redirecting to dashboard...",
                });
                navigate("/admin-dashboard");
            } else {
                toast.success("Welcome back!", {
                    description: "You have successfully logged in.",
                });
                navigate("/");
            }
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar />

            <main className="flex-1 pt-24 pb-16 flex items-center justify-center">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-md mx-auto"
                    >
                        <div className="text-center mb-8">
                            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                                <Droplet className="h-6 w-6 text-primary fill-current" />
                            </div>
                            <h1 className="font-display text-3xl font-bold text-foreground">Welcome Back</h1>
                            <p className="text-muted-foreground mt-2">Login to manage your profile and donations.</p>
                        </div>

                        <Card className="border-border/50 shadow-lg">
                            <CardHeader>
                                <CardTitle>Login</CardTitle>
                                <CardDescription>Enter your email and password to access your account</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleLogin} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="email"
                                                type="email"
                                                placeholder="john@example.com"
                                                className="pl-10"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <Label htmlFor="password">Password</Label>
                                            <Link to="#" className="text-xs text-primary hover:underline">
                                                Forgot password?
                                            </Link>
                                        </div>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="password"
                                                type="password"
                                                placeholder="••••••••"
                                                className="pl-10"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <Button
                                        type="submit"
                                        className="w-full bg-gradient-hero text-white"
                                        size="lg"
                                        disabled={loading}
                                    >
                                        {loading ? "Logging in..." : "Login"}
                                        {!loading && <ArrowRight className="h-4 w-4 ml-2" />}
                                    </Button>

                                    <p className="text-center text-sm text-muted-foreground mt-4">
                                        Don't have an account?{" "}
                                        <Link to="/register" className="text-primary hover:underline font-medium">
                                            Register
                                        </Link>
                                    </p>
                                </form>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Login;
