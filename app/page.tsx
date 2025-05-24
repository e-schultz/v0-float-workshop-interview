import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import {
  BookOpen,
  Users,
  RefreshCw,
  Lightbulb,
  MessageSquare,
  Clock,
  CheckCircle2,
  FileText,
  Sparkles,
  Repeat,
  Layers,
  Compass,
} from "lucide-react"

export default function FloatWorkshop() {
  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent mb-4">
          FLOAT Interviewer Workshop
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Emergent Signal & Inclusive Practice</p>
        <div className="flex flex-wrap gap-2 justify-center mt-4">
          {[
            "Interviewing In, Not Out",
            "Teaching as Scaffolding",
            "Infrastructure is Inclusion",
            "Ritual UX for Safety",
            "Listening as Interface",
            "Echo System",
          ].map((tag) => (
            <Badge key={tag} variant="outline" className="bg-black/5 dark:bg-white/5">
              {tag}
            </Badge>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-purple-500" />
              Workshop Duration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>4 hours (half-day) or 7 hours (full-day with extended practice)</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-purple-500" />
              Ideal Participants
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>5-15 people involved in interviewing (hiring managers, recruiters, team members)</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-purple-500" />
              Prerequisites
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>Basic interviewing experience; openness to neurodivergent perspectives</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid grid-cols-5 mb-8">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="module1">Module 1</TabsTrigger>
          <TabsTrigger value="module2">Module 2</TabsTrigger>
          <TabsTrigger value="module3">Module 3</TabsTrigger>
          <TabsTrigger value="module4">Module 4</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Workshop Goals</CardTitle>
                <CardDescription>What participants will gain</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Understand the FLOAT framework and its neurodivergent foundations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Practice key techniques like signal-driven listening and seam tracing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Develop strategies for creating accessible interview environments</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Create an implementation plan for their team or organization</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Build confidence in facilitating more inclusive interviews</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Workshop Structure</CardTitle>
                <CardDescription>A modular approach to learning FLOAT</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100">
                      Module 1
                    </Badge>
                    <span className="font-medium">Foundations & Philosophy (60 min)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100">
                      Module 2
                    </Badge>
                    <span className="font-medium">Core Techniques & Practice (90 min)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100">
                      Module 3
                    </Badge>
                    <span className="font-medium">Accessibility & Infrastructure (60 min)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100">
                      Module 4
                    </Badge>
                    <span className="font-medium">Implementation Planning (60 min)</span>
                  </div>
                  <div className="flex items-center gap-2 pl-4 text-muted-foreground">
                    <span>Breaks & transitions (30 min)</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <p className="text-sm text-muted-foreground">
                  Full-day format includes extended practice sessions and deeper implementation planning.
                </p>
              </CardFooter>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Facilitator Preparation</CardTitle>
              <CardDescription>Setting up for a successful workshop</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-medium flex items-center gap-2">
                    <FileText className="h-5 w-5 text-purple-500" />
                    Materials Needed
                  </h3>
                  <ul className="space-y-2 text-sm">
                    <li>FLOAT Interview Guide (one per participant)</li>
                    <li>Role-play scenario cards</li>
                    <li>Reflection worksheets</li>
                    <li>Implementation planning templates</li>
                    <li>Sticky notes, markers, and flip charts</li>
                    <li>Timer for activities</li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h3 className="font-medium flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-purple-500" />
                    Environment Setup
                  </h3>
                  <ul className="space-y-2 text-sm">
                    <li>Arrange seating in small groups to facilitate discussion</li>
                    <li>Create a sensory-friendly space (adjustable lighting, quiet areas)</li>
                    <li>Provide fidget tools and comfort items</li>
                    <li>Ensure captions for any video content</li>
                    <li>Have printed materials available as alternatives to digital</li>
                    <li>Set clear expectations about breaks and movement</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="module1" className="space-y-6">
          <Card>
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100">
                    Module 1
                  </Badge>
                  Foundations & Philosophy
                </CardTitle>
                <Badge variant="outline" className="flex items-center gap-1">
                  <Clock className="h-4 w-4" /> 60 minutes
                </Badge>
              </div>
              <CardDescription>Understanding the FLOAT framework and its neurodivergent foundations</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="space-y-4">
                <h3 className="font-medium flex items-center gap-2 text-lg">
                  <BookOpen className="h-5 w-5 text-purple-500" />
                  Opening (15 min)
                </h3>
                <div className="pl-7 space-y-3">
                  <div>
                    <h4 className="font-medium text-sm">Welcome & Context Setting</h4>
                    <p className="text-sm text-muted-foreground">
                      Begin by modeling FLOAT principles - share your own context, set accessibility expectations, and
                      establish psychological safety.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm">Participant Introductions</h4>
                    <p className="text-sm text-muted-foreground">
                      Invite participants to share their name, role, and one thing that helps them feel comfortable in
                      interview settings (either as interviewer or interviewee).
                    </p>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-medium flex items-center gap-2 text-lg">
                  <Layers className="h-5 w-5 text-purple-500" />
                  FLOAT Framework Overview (20 min)
                </h3>
                <div className="pl-7 space-y-3">
                  <div>
                    <h4 className="font-medium text-sm">Presentation: From Gatekeeping to Co-Creation</h4>
                    <p className="text-sm text-muted-foreground">
                      Introduce the core philosophy of FLOAT and how it differs from traditional interviewing
                      approaches.
                    </p>
                    <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4 bg-purple-50 dark:bg-purple-900/20 p-4 rounded-md">
                      <div>
                        <h5 className="font-medium text-sm">Key Points to Cover:</h5>
                        <ul className="text-sm mt-1 space-y-1">
                          <li>• Interviewing In, Not Out</li>
                          <li>• Teaching as Scaffolding not Gatekeeping</li>
                          <li>• Infrastructure is Inclusion</li>
                          <li>• Ritual UX for Psychological Safety</li>
                          <li>• Listening as Interface</li>
                          <li>• FLOAT as Echo System</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-medium text-sm">Facilitator Notes:</h5>
                        <p className="text-sm mt-1">
                          Share concrete examples for each principle. Use visuals to illustrate concepts. Encourage
                          questions throughout rather than saving them for the end.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-medium flex items-center gap-2 text-lg">
                  <Users className="h-5 w-5 text-purple-500" />
                  Reflection Activity: Interview Archaeology (25 min)
                </h3>
                <div className="pl-7 space-y-3">
                  <div>
                    <h4 className="font-medium text-sm">Small Group Discussion</h4>
                    <p className="text-sm text-muted-foreground">
                      In groups of 3-4, participants reflect on their own interview experiences (both as interviewer and
                      interviewee).
                    </p>
                    <div className="mt-2 bg-cyan-50 dark:bg-cyan-900/20 p-4 rounded-md">
                      <h5 className="font-medium text-sm flex items-center gap-2">
                        <MessageSquare className="h-4 w-4 text-cyan-500" />
                        Discussion Prompts:
                      </h5>
                      <ul className="text-sm mt-2 space-y-2">
                        <li>1. What was your best interview experience? What made it effective?</li>
                        <li>2. What was your worst interview experience? What went wrong?</li>
                        <li>3. How might neurodivergent candidates experience your current interview process?</li>
                        <li>4. What signals of capability might you be missing in your current approach?</li>
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm">Group Sharing</h4>
                    <p className="text-sm text-muted-foreground">
                      Each group shares key insights with the full workshop. Facilitator captures themes on a shared
                      board.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="module2" className="space-y-6">
          <Card>
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100">
                    Module 2
                  </Badge>
                  Core Techniques & Practice
                </CardTitle>
                <Badge variant="outline" className="flex items-center gap-1">
                  <Clock className="h-4 w-4" /> 90 minutes
                </Badge>
              </div>
              <CardDescription>Learning and practicing key FLOAT interviewing techniques</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="space-y-4">
                <h3 className="font-medium flex items-center gap-2 text-lg">
                  <Compass className="h-5 w-5 text-purple-500" />
                  Technique Deep Dive (30 min)
                </h3>
                <div className="pl-7 space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <h4 className="font-medium text-sm">Signal-Driven Listening</h4>
                      <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-md">
                        <p className="text-sm">
                          Waiting for natural emergence of patterns in a candidate's story; interjecting with resonance,
                          not redirection.
                        </p>
                        <div className="mt-2 border-t border-purple-200 dark:border-purple-800 pt-2">
                          <p className="text-sm font-medium">Example Prompts:</p>
                          <p className="text-sm mt-1">
                            "I noticed you mentioned [detail]. Could you tell me more about that?"
                          </p>
                          <p className="text-sm mt-1">
                            "That seems to connect with what you shared earlier about [topic]..."
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-medium text-sm">Seam Tracing</h4>
                      <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-md">
                        <p className="text-sm">
                          Mirroring back multi-role overlaps to name unspoken fluency and highlight hybrid strength.
                        </p>
                        <div className="mt-2 border-t border-purple-200 dark:border-purple-800 pt-2">
                          <p className="text-sm font-medium">Example Prompts:</p>
                          <p className="text-sm mt-1">
                            "It sounds like you're wearing multiple hats - [role A, role B]. How do those perspectives
                            inform each other?"
                          </p>
                          <p className="text-sm mt-1">
                            "I'm noticing a pattern where you bridge between [technical] and [human] domains..."
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-medium text-sm">Drip-Scaffolded Role Framing</h4>
                      <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-md">
                        <p className="text-sm">
                          Role expectations are metabolized slowly, through ambient layering—not dropped as
                          requirements.
                        </p>
                        <div className="mt-2 border-t border-purple-200 dark:border-purple-800 pt-2">
                          <p className="text-sm font-medium">Example Prompts:</p>
                          <p className="text-sm mt-1">
                            "Our team is currently navigating [challenge]. How have you approached similar situations?"
                          </p>
                          <p className="text-sm mt-1">
                            "We have some ideas about direction, but we'd also rely on your experiences to shape that
                            vision."
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-medium text-sm">Teaching-as-Practice</h4>
                      <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-md">
                        <p className="text-sm">
                          Frames mentorship as capability-mirroring, not technical filtering. Looks for ability to
                          transfer and translate.
                        </p>
                        <div className="mt-2 border-t border-purple-200 dark:border-purple-800 pt-2">
                          <p className="text-sm font-medium">Example Prompts:</p>
                          <p className="text-sm mt-1">
                            "How do you approach helping someone understand a complex concept?"
                          </p>
                          <p className="text-sm mt-1">
                            "If you were to help a teammate understand [concept], how would you approach that?"
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-medium flex items-center gap-2 text-lg">
                  <Repeat className="h-5 w-5 text-purple-500" />
                  Role-Play Practice (60 min)
                </h3>
                <div className="pl-7 space-y-3">
                  <div>
                    <h4 className="font-medium text-sm">Trio Role-Play Setup</h4>
                    <p className="text-sm text-muted-foreground">
                      Participants form groups of three, rotating through roles: Interviewer, Candidate, and Observer.
                    </p>
                    <div className="mt-2 bg-cyan-50 dark:bg-cyan-900/20 p-4 rounded-md">
                      <h5 className="font-medium text-sm">Role Instructions:</h5>
                      <ul className="text-sm mt-2 space-y-2">
                        <li>
                          <span className="font-medium">Interviewer:</span> Practice the FLOAT techniques, focusing on
                          one or two specific approaches.
                        </li>
                        <li>
                          <span className="font-medium">Candidate:</span> Respond authentically based on your real
                          experiences, or use the provided scenario card.
                        </li>
                        <li>
                          <span className="font-medium">Observer:</span> Take notes on specific moments where FLOAT
                          techniques were used effectively or could be enhanced.
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm">Practice Rounds (15 min each)</h4>
                    <p className="text-sm text-muted-foreground">
                      Each round includes 10 minutes of interview practice and 5 minutes of feedback and reflection.
                    </p>
                    <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-md">
                        <h5 className="font-medium text-sm">Round 1 Focus:</h5>
                        <p className="text-sm mt-1">Signal-Driven Listening & Grounded Transparency</p>
                      </div>
                      <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-md">
                        <h5 className="font-medium text-sm">Round 2 Focus:</h5>
                        <p className="text-sm mt-1">Seam Tracing & Drip-Scaffolded Role Framing</p>
                      </div>
                      <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-md">
                        <h5 className="font-medium text-sm">Round 3 Focus:</h5>
                        <p className="text-sm mt-1">Teaching-as-Practice & Co-Created Closing</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm">Debrief (15 min)</h4>
                    <p className="text-sm text-muted-foreground">
                      Full group discussion on insights, challenges, and breakthroughs from the practice sessions.
                    </p>
                    <div className="mt-2 bg-cyan-50 dark:bg-cyan-900/20 p-4 rounded-md">
                      <h5 className="font-medium text-sm flex items-center gap-2">
                        <MessageSquare className="h-4 w-4 text-cyan-500" />
                        Debrief Questions:
                      </h5>
                      <ul className="text-sm mt-2 space-y-2">
                        <li>1. What felt different about using the FLOAT approach compared to your usual style?</li>
                        <li>2. Which techniques felt most natural? Which were challenging?</li>
                        <li>3. What unexpected insights emerged during your practice interviews?</li>
                        <li>4. How might these techniques change the quality of signal you receive from candidates?</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="module3" className="space-y-6">
          <Card>
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100">
                    Module 3
                  </Badge>
                  Accessibility & Infrastructure
                </CardTitle>
                <Badge variant="outline" className="flex items-center gap-1">
                  <Clock className="h-4 w-4" /> 60 minutes
                </Badge>
              </div>
              <CardDescription>Creating systems and environments that support inclusive interviewing</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="space-y-4">
                <h3 className="font-medium flex items-center gap-2 text-lg">
                  <Layers className="h-5 w-5 text-purple-500" />
                  Accessibility as Normative Baseline (20 min)
                </h3>
                <div className="pl-7 space-y-3">
                  <div>
                    <h4 className="font-medium text-sm">Presentation: Infrastructure is Inclusion</h4>
                    <p className="text-sm text-muted-foreground">
                      Explore how interview structures and environments can be designed for neurodivergent accessibility
                      by default.
                    </p>
                    <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4 bg-purple-50 dark:bg-purple-900/20 p-4 rounded-md">
                      <div>
                        <h5 className="font-medium text-sm">Key Areas to Cover:</h5>
                        <ul className="text-sm mt-1 space-y-1">
                          <li>• Communication options (video, phone, text)</li>
                          <li>• Sensory considerations in physical/virtual spaces</li>
                          <li>• Predictable structure and timing</li>
                          <li>• Advance information and preparation materials</li>
                          <li>• Flexibility in response formats</li>
                          <li>• Processing time and breaks</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-medium text-sm">Facilitator Notes:</h5>
                        <p className="text-sm mt-1">
                          Emphasize that these aren't "special accommodations" but better design for everyone. Share
                          examples of how these practices benefit all candidates, not just neurodivergent ones.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-medium flex items-center gap-2 text-lg">
                  <Users className="h-5 w-5 text-purple-500" />
                  Activity: Accessibility Audit (40 min)
                </h3>
                <div className="pl-7 space-y-3">
                  <div>
                    <h4 className="font-medium text-sm">Small Group Work</h4>
                    <p className="text-sm text-muted-foreground">
                      In teams of 3-4, participants audit their current interview process for accessibility barriers.
                    </p>
                    <div className="mt-2 bg-cyan-50 dark:bg-cyan-900/20 p-4 rounded-md">
                      <h5 className="font-medium text-sm flex items-center gap-2">
                        <MessageSquare className="h-4 w-4 text-cyan-500" />
                        Audit Framework:
                      </h5>
                      <div className="mt-2 space-y-3">
                        <div>
                          <p className="text-sm font-medium">1. Map the candidate journey</p>
                          <p className="text-sm">
                            Outline each step from application to offer, including all touchpoints and communications.
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">2. Identify potential barriers</p>
                          <p className="text-sm">
                            For each step, consider sensory, cognitive, emotional, and physical barriers that might
                            exist.
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">3. Redesign for inclusion</p>
                          <p className="text-sm">
                            Propose specific changes to remove barriers and implement FLOAT principles.
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">4. Prioritize changes</p>
                          <p className="text-sm">
                            Identify high-impact, low-effort improvements that could be implemented immediately.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm">Gallery Walk & Discussion</h4>
                    <p className="text-sm text-muted-foreground">
                      Teams post their audit results and solutions. All participants review and add suggestions using
                      sticky notes.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="module4" className="space-y-6">
          <Card>
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100">
                    Module 4
                  </Badge>
                  Implementation Planning
                </CardTitle>
                <Badge variant="outline" className="flex items-center gap-1">
                  <Clock className="h-4 w-4" /> 60 minutes
                </Badge>
              </div>
              <CardDescription>Creating an action plan to implement FLOAT in your organization</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="space-y-4">
                <h3 className="font-medium flex items-center gap-2 text-lg">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  Implementation Strategies (20 min)
                </h3>
                <div className="pl-7 space-y-3">
                  <div>
                    <h4 className="font-medium text-sm">Presentation: Pathways to Adoption</h4>
                    <p className="text-sm text-muted-foreground">
                      Explore different approaches to implementing FLOAT, from individual practice to team-wide
                      adoption.
                    </p>
                    <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-4 bg-purple-50 dark:bg-purple-900/20 p-4 rounded-md">
                      <div>
                        <h5 className="font-medium text-sm">Individual Level</h5>
                        <ul className="text-sm mt-1 space-y-1">
                          <li>• Personal practice development</li>
                          <li>• Modeling in your own interviews</li>
                          <li>• Documenting outcomes and insights</li>
                          <li>• Sharing experiences with colleagues</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-medium text-sm">Team Level</h5>
                        <ul className="text-sm mt-1 space-y-1">
                          <li>• Shared interview guides</li>
                          <li>• Peer observation and feedback</li>
                          <li>• Candidate experience surveys</li>
                          <li>• Team reflection sessions</li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-medium text-sm">Organizational Level</h5>
                        <ul className="text-sm mt-1 space-y-1">
                          <li>• Interview training programs</li>
                          <li>• Hiring process redesign</li>
                          <li>• Accessibility infrastructure</li>
                          <li>• Metrics and evaluation</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-medium flex items-center gap-2 text-lg">
                  <Compass className="h-5 w-5 text-purple-500" />
                  Action Planning (30 min)
                </h3>
                <div className="pl-7 space-y-3">
                  <div>
                    <h4 className="font-medium text-sm">Individual Work</h4>
                    <p className="text-sm text-muted-foreground">
                      Participants create personal implementation plans using the provided template.
                    </p>
                    <div className="mt-2 bg-cyan-50 dark:bg-cyan-900/20 p-4 rounded-md">
                      <h5 className="font-medium text-sm flex items-center gap-2">
                        <MessageSquare className="h-4 w-4 text-cyan-500" />
                        Implementation Plan Template:
                      </h5>
                      <div className="mt-2 space-y-3">
                        <div>
                          <p className="text-sm font-medium">1. My FLOAT Commitment</p>
                          <p className="text-sm">
                            Identify 2-3 specific FLOAT techniques or principles you commit to implementing.
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">2. First Steps</p>
                          <p className="text-sm">
                            What specific actions will you take in your next interview? What preparation is needed?
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">3. Team Influence</p>
                          <p className="text-sm">
                            How might you share these approaches with colleagues? What resources would help?
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">4. Potential Barriers</p>
                          <p className="text-sm">What challenges do you anticipate? How might you address them?</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">5. Success Indicators</p>
                          <p className="text-sm">
                            How will you know if your implementation is working? What signals will you look for?
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-medium flex items-center gap-2 text-lg">
                  <RefreshCw className="h-5 w-5 text-purple-500" />
                  Closing & Next Steps (10 min)
                </h3>
                <div className="pl-7 space-y-3">
                  <div>
                    <h4 className="font-medium text-sm">Commitment Sharing</h4>
                    <p className="text-sm text-muted-foreground">
                      Participants briefly share their key commitments with the full group.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm">Resources & Support</h4>
                    <p className="text-sm text-muted-foreground">
                      Provide additional resources, including the FLOAT Interview Guide, example prompts, and follow-up
                      support options.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm">Feedback Collection</h4>
                    <p className="text-sm text-muted-foreground">
                      Gather feedback on the workshop to model the recursive improvement aspect of FLOAT.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="mt-12 bg-gradient-to-r from-purple-100 to-cyan-100 dark:from-purple-900/30 dark:to-cyan-900/30 p-6 rounded-lg">
        <div className="flex items-center gap-3 mb-4">
          <RefreshCw className="h-6 w-6 text-purple-500" />
          <h2 className="text-xl font-semibold">Workshop Extensions</h2>
        </div>
        <p className="mb-4">
          For full-day workshops or teams wanting deeper implementation, consider these extensions:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white/50 dark:bg-black/20 p-4 rounded-md">
            <h3 className="font-medium mb-2">Case Study Development</h3>
            <p className="text-sm">
              Teams create detailed case studies of their current interview process and redesign them using FLOAT
              principles. This includes creating specific questions, prompts, and accessibility considerations.
            </p>
          </div>

          <div className="bg-white/50 dark:bg-black/20 p-4 rounded-md">
            <h3 className="font-medium mb-2">Extended Role Play</h3>
            <p className="text-sm">
              Conduct full 30-minute mock interviews using the FLOAT approach, with comprehensive feedback and
              discussion. Record sessions (with permission) for deeper analysis.
            </p>
          </div>

          <div className="bg-white/50 dark:bg-black/20 p-4 rounded-md">
            <h3 className="font-medium mb-2">Candidate Materials Design</h3>
            <p className="text-sm">
              Create candidate-facing materials that explain the FLOAT approach and help candidates prepare. This might
              include pre-interview guides, accessibility options, and expectation-setting documents.
            </p>
          </div>

          <div className="bg-white/50 dark:bg-black/20 p-4 rounded-md">
            <h3 className="font-medium mb-2">Organizational Change Planning</h3>
            <p className="text-sm">
              Develop a comprehensive plan for implementing FLOAT across the organization, including training,
              resources, metrics, and change management strategies.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
