"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Image from "next/image";
import { ArrowRight, ArrowUp } from "lucide-react";

export default function AddLessonPage() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    tone: "",
    access: "free",
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  

  function updateForm(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setIsSubmitting(true);
  
    try {
      const data = new FormData();
  
      data.append("title", form.title);
      data.append("description", form.description);
      data.append("category", form.category);
      data.append("tone", form.tone);
      data.append("access", form.access);
  
      if (imageFile) {
        data.append("image", imageFile); 
      }
  
      const res = await fetch("http://localhost:8000/addLesson", {
        method: "POST",
        // headers: {
        //   Authorization: `Bearer ${token}`,
        // },
        body: data,
      });
  
      const result = await res.json();
  
      if (!res.ok) {
        throw new Error(result?.message || "Could not add lesson.");
      }
  
      setMessage("Lesson added successfully.");
      setForm({
        title: "",
        description: "",
        category: "",
        tone: "",
        access: "free",
      });
      setImageFile(null);
      setImagePreview("");
      const imageInput = document.getElementById("image");
      if (imageInput) imageInput.value = "";
    } 
    catch (error) {
      setMessage(error.message || "Could not add lesson. Please try again.");
    } 
    finally {
      setIsSubmitting(false);
    }
  }


  function handleCancel() {
    setForm({
      title: "",
      description: "",
      category: "",
      tone: "",
      access: "free",
    });
    setImageFile(null);
    setImagePreview("");
    setMessage("");
  }

  return (
    <div className='overflow-x-hidden bg-primary-bg px-6 py-24 font-dm-sans'>
        <div className='max-w-360 mx-auto'>
            <div className="mb-8">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-secondary-bg block" />
                  <p className="text-primary-text text-xs font-bold leading-4 tracking-[8%]">ADD LESSON</p> 
                </div>

                <div>
                  <p className="text-primary-text font-fraunces font-semibold text-[44px] leading-13 my-2.5">Share a new life lesson</p>
                  <p className="max-w-190 leading-6.5 text-secondary-text">Write down what life taught you. Your lesson will be saved to your account and can be shared with the community.</p>
                </div>
            </div>

            <Card className="w-full rounded-[24px] border border-divider bg-card shadow-[0px_2px_8px_0px_#2220220F] p-7 sm:p-10">
              <CardContent className="px-0">
                <form onSubmit={handleSubmit} className="relative space-y-7">
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-sm font-semibold">
                      Lesson Title
                    </Label>
                    <Input
                      id="title"
                      value={form.title}
                      onChange={(e) => updateForm("title", e.target.value)}
                      placeholder="I stayed silent in a meeting, and it cost us the client"
                      maxLength={100}
                      className="h-12 rounded-xl border-divider px-4 text-sm"
                    />
                    <p className="text-xs text-secondary-text">
                      Keep it short and meaningful. {form.title.length}/100 characters
                    </p>
                  </div>
    
                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-sm font-semibold">
                      Full Description / Story / Insight
                    </Label>
                    <Textarea
                      id="description"
                      value={form.description}
                      onChange={(e) => updateForm("description", e.target.value)}
                      placeholder="Write what happened and what you learned."
                      maxLength={5000}
                      className="min-h-40 resize-none rounded-xl border-divider px-4 py-3 text-sm leading-6"
                    />
                    <p className="text-xs text-secondary-text">
                      {form.description.length}/5000 characters
                    </p>
                  </div>
    
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="min-w-0 space-y-2">
                      <Label className="text-sm font-semibold">Category</Label>
                      <Select
                        value={form.category}
                        onValueChange={(value) => updateForm("category", value)}
                      >
                        <SelectTrigger className="h-12 w-full rounded-xl border-divider px-4 text-sm">
                          <SelectValue placeholder="Choose Category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="personal-growth">Personal Growth</SelectItem>
                          <SelectItem value="career">Career</SelectItem>
                          <SelectItem value="relationships">Relationships</SelectItem>
                          <SelectItem value="mindset">Mindset</SelectItem>
                          <SelectItem value="mistakes-learned">Mistakes Learned</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
    
                    <div className="min-w-0 space-y-2">
                      <Label className="text-sm font-semibold">Emotional Tone</Label>
                      <Select
                        value={form.tone}
                        onValueChange={(value) => updateForm("tone", value)}
                      >
                        <SelectTrigger className="h-12 w-full rounded-xl border-divider px-4 text-sm">
                          <SelectValue placeholder="Choose Tone" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="motivational">Motivational</SelectItem>
                          <SelectItem value="sad">Sad</SelectItem>
                          <SelectItem value="realization">Realization</SelectItem>
                          <SelectItem value="gratitude">Gratitude</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
    
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="image" className="text-sm font-semibold">
                        Featured Image
                      </Label>
                      <span className="rounded-full bg-pill-bg px-2.5 py-1 text-xs text-secondary-text">
                        Optional
                      </span>
                    </div>
    
                    <label
                      htmlFor="image"
                      className="flex min-h-37.5 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-secondary-text/60 bg-primary-bg px-2 py-1 text-center hover:border-primary-text"
                    >
                      {imagePreview ? (
                          <Image
                            src={imagePreview}
                            alt="Featured image preview"
                            width={618}
                            height={156}
                            className="max-h-36 w-full max-w-full rounded-lg object-cover"
                          />
                        ) : (
                        <>
                          <span className="mb-3 grid size-10 place-items-center rounded-full bg-third-bg text-lg text-third-text">
                            <ArrowUp size={16} />
                          </span>
                          <span className="text-sm font-semibold">
                            Click to upload or drag and drop
                          </span>
                          <span className="mt-1.5 text-xs text-secondary-text">
                            PNG, JPG or WEBP · up to 5 MB
                          </span>
                        </>
                      )}
                    </label>
                  
                    <Input
                      id="image"
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                    
                        if (!file) {
                          setImageFile(null);
                          setImagePreview("");
                          return;
                        }
                    
                        if (file.size > 5 * 1024 * 1024) {
                          setMessage("Image must be 5 MB or smaller.");
                          e.target.value = "";
                          setImageFile(null);
                          setImagePreview("");
                          return;
                        }
                    
                        setMessage("");
                        setImageFile(file);
                        setImagePreview(URL.createObjectURL(file));
                      }}
                    />

                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold">Access Level</Label>
                  
                    <Select
                      value={form.access}
                      onValueChange={(value) => updateForm("access", value)}
                    >
                      <SelectTrigger className="h-12 w-full rounded-xl border-divider px-4 text-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="free">Free</SelectItem>
                        <SelectItem value="premium">Premium</SelectItem>
                      </SelectContent>
                    </Select>
                  
                    <div className="rounded-xl border border-divider p-1.5">
                      <button
                        type="button"
                        onClick={() => updateForm("access", "free")}
                        className={`flex min-h-12 w-full flex-wrap items-center gap-3 rounded-lg px-3 py-2 text-left text-sm ${
                          form.access === "free" ? "bg-pill-bg" : ""
                        }`}
                      >
                        <span>◉</span>
                        <span className="font-medium">Free</span>
                        <span className="text-secondary-text">Visible to everyone</span>
                      </button>
                        
                      <button
                        type="button"
                        onClick={() => updateForm("access", "premium")}
                        className={`flex min-h-12 w-full flex-wrap items-center gap-3 rounded-lg px-3 py-2 text-left text-sm ${
                          form.access === "premium" ? "bg-pill-bg" : ""
                        }`}
                      >
                        <span>★</span>
                        <span className="font-medium">Premium</span>
                        <span className="text-secondary-text">
                          Visible to Premium members only
                        </span>
                      </button>
                    </div>
                        
                    <p className="text-xs text-secondary-text">
                      Choose who can read this lesson.
                    </p>
                  </div>
                        
                  {message && (
                    <p role="status" className="text-sm text-secondary-text">
                      {message}
                    </p>
                  )}
    
                  <div className="flex gap-3 pt-1">
                    <Button type="submit" variant="secondary">
                      Submit Lesson <span className="ml-2"><ArrowRight size={16} /></span>
                    </Button>
              
                    <Button type="button" variant="primary" onClick={handleCancel}>
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
        </div>
    </div>
  );
}
