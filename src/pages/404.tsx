import Head from "next/head";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Search } from "lucide-react";

export default function Custom404() {
  return (
    <>
      <Head>
        <title>404: Page Not Found - Structure Buildify</title>
        <meta name="description" content="The page you were looking for could not be found." />
      </Head>
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] bg-background text-foreground text-center px-4">
        <div className="flex items-center text-primary font-bold text-8xl md:text-9xl">
          <span>4</span>
          <Search className="w-20 h-20 md:w-24 md:h-24 mx-2" />
          <span>4</span>
        </div>
        <h1 className="mt-8 text-3xl md:text-4xl font-bold tracking-tight">
          Page Not Found
        </h1>
        <p className="mt-4 max-w-md text-lg text-foreground/70">
          Sorry, we couldn't find the page you're looking for. It might have been moved, deleted, or maybe it never existed.
        </p>
        <div className="mt-10">
          <Link href="/">
            <Button size="lg">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Go Back Home
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
}