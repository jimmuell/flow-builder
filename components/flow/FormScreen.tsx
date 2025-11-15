"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react"
import { FlowNode } from "@/lib/types"

interface FormScreenProps {
  node: FlowNode
  onSubmit: (data: Record<string, string>) => void
  onBack?: () => void
  defaultValues?: Record<string, string>
  progress?: { current: number; total: number }
}

export function FormScreen({ node, onSubmit, onBack, defaultValues, progress }: FormScreenProps) {
  // Build Zod schema dynamically from form fields
  const schemaShape: Record<string, z.ZodTypeAny> = {}
  
  node.formFields?.forEach(field => {
    let fieldSchema: z.ZodTypeAny
    
    switch (field.type) {
      case "email":
        fieldSchema = z.string().email("Please enter a valid email address")
        break
      case "tel":
        fieldSchema = z.string().min(10, "Please enter a valid phone number")
        break
      case "number":
        fieldSchema = z.string().regex(/^\d+$/, "Please enter a valid number")
        break
      default:
        fieldSchema = z.string().min(2, `${field.label} must be at least 2 characters`).max(200)
    }
    
    if (!field.required) {
      fieldSchema = fieldSchema.optional().or(z.literal(""))
    }
    
    schemaShape[field.id] = fieldSchema
  })
  
  const formSchema = z.object(schemaShape)
  type FormData = z.infer<typeof formSchema>

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: defaultValues || {},
  })

  const onFormSubmit = (data: FormData) => {
    onSubmit(data as Record<string, string>)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary p-4">
      <Card className="w-full max-w-md shadow-xl transition-all duration-300">
        <CardHeader>
          {progress && (
            <div className="mb-4">
              <div className="flex justify-between text-sm text-muted-foreground mb-2">
                <span>Step {progress.current} of {progress.total}</span>
                <span>{Math.round((progress.current / progress.total) * 100)}%</span>
              </div>
              <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${(progress.current / progress.total) * 100}%` }}
                />
              </div>
            </div>
          )}
          <CardTitle className="text-2xl">{node.question}</CardTitle>
          {node.formDescription && (
            <CardDescription className="text-base mt-2">
              {node.formDescription}
            </CardDescription>
          )}
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
            {node.formFields?.map((field) => (
              <div key={field.id} className="space-y-2">
                <Label htmlFor={field.id}>
                  {field.label} {field.required && <span className="text-destructive">*</span>}
                </Label>
                <Input
                  id={field.id}
                  type={field.type}
                  placeholder={field.placeholder}
                  {...register(field.id)}
                  className={errors[field.id] ? "border-destructive focus-visible:ring-destructive" : ""}
                  aria-invalid={!!errors[field.id]}
                  aria-describedby={errors[field.id] ? `${field.id}-error` : undefined}
                />
                {errors[field.id] && (
                  <p 
                    id={`${field.id}-error`}
                    className="text-sm text-destructive"
                    role="alert"
                  >
                    {errors[field.id]?.message as string}
                  </p>
                )}
              </div>
            ))}

            <div className="flex gap-3 pt-2">
              {onBack && (
                <Button 
                  type="button"
                  variant="outline"
                  onClick={onBack}
                  className="min-h-[44px] flex-1"
                  aria-label="Go back to previous step"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              )}
              <Button 
                type="submit" 
                className="flex-1 min-h-[44px]" 
                size="lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Next
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

