import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LogIn, UserPlus, ShoppingCart } from "lucide-react";

interface AuthPromptProps {
  title?: string;
  description?: string;
  compact?: boolean;
  className?: string;
}

export default function AuthPrompt({ 
  title = "Sign In to Shop", 
  description = "Create an account or sign in to add items to your cart and make purchases.",
  compact = false,
  className = ""
}: AuthPromptProps) {
  if (compact) {
    return (
      <div className={`text-center py-4 ${className}`}>
        <p className="text-sm text-muted-foreground mb-3">{description}</p>
        <div className="flex gap-2 justify-center">
          <Button size="sm" asChild>
            <Link to="/login">
              <LogIn className="w-4 h-4 mr-2" />
              Sign In
            </Link>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link to="/register">
              <UserPlus className="w-4 h-4 mr-2" />
              Sign Up
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <Card className={`border-primary/20 bg-primary/5 ${className}`}>
      <CardContent className="p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
          <ShoppingCart className="w-8 h-8 text-primary" />
        </div>
        
        <h3 className="text-xl font-semibold mb-3">{title}</h3>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          {description}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild>
            <Link to="/login">
              <LogIn className="w-4 h-4 mr-2" />
              Sign In
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/register">
              <UserPlus className="w-4 h-4 mr-2" />
              Create Account
            </Link>
          </Button>
        </div>
        
        <div className="mt-6 text-sm text-muted-foreground">
          <p>Demo credentials available on the sign-in page</p>
        </div>
      </CardContent>
    </Card>
  );
}
