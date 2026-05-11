import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export default function FrameworksPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-gray-900">Expert Hub</h1>

      {/* Expert Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Badge className="bg-indigo-100 text-indigo-700">[H]</Badge>
              <CardTitle className="text-base">Alex Hormozi</CardTitle>
            </div>
            <p className="text-sm text-gray-500">$100M Offers · $100M Leads</p>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-gray-700">
            <div>
              <p className="font-semibold mb-1">Grand Slam Offer Formula</p>
              <p>Dream Outcome × Perceived Likelihood ÷ (Time to Result × Effort & Sacrifice). Stack bonuses until value overwhelms the price.</p>
            </div>
            <div>
              <p className="font-semibold mb-1">Core Four Acquisition</p>
              <p>Warm Outreach · Cold Outreach · Paid Ads · Content. Master one before layering the next.</p>
            </div>
            <div>
              <p className="font-semibold mb-1">Volume Principle</p>
              <p>The person who does the most outreach wins. Volume is not optional — it is the strategy.</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Badge className="bg-amber-100 text-amber-700">[S]</Badge>
              <CardTitle className="text-base">Sabri Suby</CardTitle>
            </div>
            <p className="text-sm text-gray-500">Sell Like Crazy</p>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-gray-700">
            <div>
              <p className="font-semibold mb-1">Dream Buyer Persona</p>
              <p>Name them. Know their daily frustrations, their secret desires, the exact words they use when describing their problem.</p>
            </div>
            <div>
              <p className="font-semibold mb-1">Godfather Offer</p>
              <p>Make an offer so good that saying no feels stupid. The hook is the single sentence that creates that feeling.</p>
            </div>
            <div>
              <p className="font-semibold mb-1">Diagnose Before Prescribing</p>
              <p>Never pitch before diagnosing. Ask 5 questions. Understand the exact pain. Then — and only then — present your solution.</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Badge className="bg-emerald-100 text-emerald-700">[J]</Badge>
              <CardTitle className="text-base">Jonathan Stark</CardTitle>
            </div>
            <p className="text-sm text-gray-500">Ditching Hourly</p>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-gray-700">
            <div>
              <p className="font-semibold mb-1">Value Pricing Ladder</p>
              <p>Price based on the value the outcome delivers to the client — not your hours. What is a 14-hour-per-week time savings worth over a year?</p>
            </div>
            <div>
              <p className="font-semibold mb-1">3-Tier Proposal System</p>
              <p>Essential · Professional · Enterprise. Tier 2 is your anchor — make it the obvious choice. Let clients self-select.</p>
            </div>
            <div>
              <p className="font-semibold mb-1">Why Hourly Kills Income</p>
              <p>Hourly billing punishes efficiency. The faster you work, the less you earn. Value pricing rewards expertise.</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Badge className="bg-rose-100 text-rose-700">[P]</Badge>
              <CardTitle className="text-base">Patrick McKenzie (patio11)</CardTitle>
            </div>
            <p className="text-sm text-gray-500">Developer Repositioning</p>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-gray-700">
            <div>
              <p className="font-semibold mb-1">Developer Repositioning</p>
              <p>Stop selling 'software development.' Sell outcomes. 'I help fintech startups reduce onboarding drop-off by 40%.'</p>
            </div>
            <div>
              <p className="font-semibold mb-1">High-Margin Industry List</p>
              <p>SaaS · Fintech · Healthcare Ops · Logistics · Legal Tech. These industries understand software ROI and pay for it.</p>
            </div>
            <div>
              <p className="font-semibold mb-1">Charge More Philosophy</p>
              <p>Your rate is a signal. Low rates signal low value. Raising prices is not greed — it is repositioning. Do it before you feel ready.</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Reference Tables */}
      <div className="space-y-6">
        <Card>
          <CardHeader><CardTitle className="text-base">Grand Slam Offer Elements</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Element</TableHead>
                  <TableHead>Question to Answer</TableHead>
                  <TableHead>Example</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  ['Dream Outcome', 'What transformation does the client get?', 'Save 14 hours/week on manual reporting'],
                  ['Perceived Likelihood', 'Why will they definitely get the result?', 'We have done this for 8 similar companies'],
                  ['Time to Result', 'How fast do they see it?', 'Live in 11 business days'],
                  ['Effort & Sacrifice', 'How easy is it on them?', 'We handle everything — 2 calls total'],
                  ['Bonuses', 'What extras make it unfair to refuse?', 'Free 90-day support + SOP documentation'],
                  ['Guarantee', 'What risk are you taking away?', 'Full refund if KPIs not hit in 30 days'],
                ].map(([el, q, ex]) => (
                  <TableRow key={el}>
                    <TableCell className="font-medium text-sm">{el}</TableCell>
                    <TableCell className="text-sm text-gray-600">{q}</TableCell>
                    <TableCell className="text-sm text-gray-500 italic">{ex}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Core Four Channels</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Channel</TableHead>
                  <TableHead>What It Is</TableHead>
                  <TableHead>How to Use It</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  ['Warm Outreach', 'Messaging people you already know', 'Past clients, LinkedIn connections, referrals'],
                  ['Cold Outreach', 'Reaching strangers directly', 'Cold email, LinkedIn DMs, Upwork proposals'],
                  ['Paid Ads', 'Paying to reach audiences', 'LinkedIn ads, Google ads (later stage)'],
                  ['Content', 'Publishing to attract inbound', 'LinkedIn posts, LinkedIn articles, case studies'],
                ].map(([ch, what, how]) => (
                  <TableRow key={ch}>
                    <TableCell className="font-medium text-sm">{ch}</TableCell>
                    <TableCell className="text-sm text-gray-600">{what}</TableCell>
                    <TableCell className="text-sm text-gray-500">{how}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">3-Tier Pricing Psychology</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tier</TableHead>
                  <TableHead>Contents</TableHead>
                  <TableHead>Psychology</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  ['Essential (Tier 1)', 'Core deliverable only', 'Makes Tier 2 look reasonable by comparison'],
                  ['Professional (Tier 2)', 'Core + 2 bonuses', 'The anchor — obvious value for the price'],
                  ['Enterprise (Tier 3)', 'Full-service + guarantee + support', 'Makes Tier 2 feel like a bargain'],
                ].map(([tier, contents, psy]) => (
                  <TableRow key={tier}>
                    <TableCell className="font-medium text-sm">{tier}</TableCell>
                    <TableCell className="text-sm text-gray-600">{contents}</TableCell>
                    <TableCell className="text-sm text-gray-500">{psy}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">High-Margin Niches</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Industry</TableHead>
                  <TableHead>Why They Pay More</TableHead>
                  <TableHead>Entry Angle</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  ['SaaS', 'Software ROI is obvious — it compounds', 'Onboarding automation, churn reduction tools'],
                  ['Fintech', 'Compliance & efficiency are dollar-denominated', 'Reporting dashboards, reconciliation tools'],
                  ['Healthcare Ops', 'Time savings = direct staff cost reduction', 'Scheduling systems, patient flow automation'],
                  ['Logistics', 'Every hour of delay has a real cost', 'Dispatch optimization, real-time tracking'],
                  ['Legal Tech', 'Billable-hour savings are huge', 'Document automation, case management'],
                ].map(([ind, why, entry]) => (
                  <TableRow key={ind}>
                    <TableCell className="font-medium text-sm">{ind}</TableCell>
                    <TableCell className="text-sm text-gray-600">{why}</TableCell>
                    <TableCell className="text-sm text-gray-500">{entry}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
