import { BlogFooter } from "../../blogs/blog-footer";
import { BlogHeader } from "../../blogs/BlogHeader";
import { BlogLayout } from "../../blogs/BlogLayout";
import { CodeBlock } from "../../blogs/code-block";
import { InlineCode } from "../../blogs/inline-code";

const title = "Ten Claude Code Skills That Made Me Faster";

const route = "ten-claude-code-skills-that-made-me-faster";
const heroImg = `/${route}/hero.png`;

const mediumUrl =
  "https://medium.com/@yu.cao20041208/ten-claude-code-skills-that-made-me-faster-d9be34a3bf1b";
const sixHabitsUrl =
  "https://medium.com/@yu.cao20041208/six-habits-that-made-me-faster-in-claude-code-desktop-cbcada154a80";
const tstackUrl = "https://github.com/t3dotgg/tstack";
const cstackUrl = "https://github.com/YuDavidCao/cstack";

const description =
  "The Claude Code skills I use to ship without hand-holding, close finished threads, catch up on old ones, and look back at how I work.";

const h2ClassName = "font-serif text-3xl font-bold mt-10 mb-4 tracking-tight";
const listClassName = "list-disc pl-6 mb-4 space-y-2";
const linkClassName = "text-sepia dark:text-dark-sepia underline";

const mineFolder = `~/.claude/skills/mine/
  .claude-plugin/
    plugin.json        <- { "name": "mine" }
  skills/
    if-archive/SKILL.md
    summary/SKILL.md
    retro/SKILL.md`;

export function TenClaudeCodeSkillsThatMadeMeFaster() {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <link rel="canonical" href={`https://yudavidcao.github.io/blog/${route}`} />
      <BlogLayout>
        <BlogHeader
          title={title}
          date="December 31, 2026"
          heroImgSrc={heroImg}
          heroImgAlt="A sidebar full of Claude Code threads, some already archived, next to a prompt box where typing /mine: lists eight skills"
        />
        <article className="prose prose-lg max-w-none font-sans dark:prose-invert">
          <p className="mb-4">
            <em>{description}</em>
          </p>
          <p className="mb-4">
            In{" "}
            <a className={linkClassName} href={sixHabitsUrl} target="_blank" rel="noopener noreferrer">
              an earlier post
            </a>{" "}
            I said that prompts you keep repeating should become skills. A skill
            is a packaged set of instructions that Claude loads when you call it
            by name, or when a task matches it. These are ten I use all the
            time, and when I reach for each one. I use them in Claude Code, but
            most of the ideas carry over to any coding agent that supports
            skills.
          </p>

          <h2 className={h2ClassName}>1. full-send and full-stop</h2>
          <p className="mb-4">
            From my experience, usually, Claude finishes a change and then asks me
            whether it should commit; then whether it should open a PR; then
            whether it should merge. If I’m in another thread by then, the work
            just sits there waiting for a yes.
          </p>
          <p className="mb-4">
            When I say “full send”, Claude takes the change all the way to a
            merged PR. It proves the change works, has a fresh Claude review it,
            files the PR, fixes what CI and the review bots find, and merges
            once everything passes. “Full stop” does the same work but leaves
            the merge to me.
          </p>
          <p className="mb-4">
            These two skills come from{" "}
            <a className={linkClassName} href={tstackUrl} target="_blank" rel="noopener noreferrer">
              Theo’s tstack
            </a>
            . I use{" "}
            <a className={linkClassName} href={cstackUrl} target="_blank" rel="noopener noreferrer">
              cstack
            </a>
            , my fork of it for Claude. The original has GPT review the code,
            and mine uses a second Claude as I only have a Claude subscription.
          </p>

          <h2 className={h2ClassName}>2. The four archive skills</h2>
          <p className="mb-4">
            When I get into a flow state, I sometimes have ten or more threads
            open at once. Oftentimes when a thread finishes it catches my
            attention, then I click into it, and I spend ten seconds figuring
            out what’s going on before I realize it was already done. So I
            started archiving old threads as a habit.
          </p>
          <p className="mb-4">
            Soon after, I ran into the next problem: how do I know a thread is really
            done? For an older thread I’ve lost the context, and finding out
            takes longer than the ten seconds I was trying to save. So I made
            four skills that find out for me:
          </p>
          <ul className={listClassName}>
            <li>
              <InlineCode>/check-archive</InlineCode> only checks. It tells me
              yes or no, and what’s left if it’s a no.
            </li>
            <li>
              <InlineCode>/if-archive</InlineCode> checks, and archives the
              thread if the work is done.
            </li>
            <li>
              <InlineCode>/to-archive</InlineCode> does whatever is left, then
              stops. It doesn’t archive the thread.
            </li>
            <li>
              <InlineCode>/force-archive</InlineCode> does whatever is left, then
              archives the thread by itself.
            </li>
          </ul>
          <p className="mb-4">
            All four share the same definition of done. Claude has to look at
            the real state instead of going by memory:
          </p>
          <ul className={listClassName}>
            <li>Everything I asked for in the thread is done and checked.</li>
            <li>No question is still waiting for my answer.</li>
            <li>
              Nothing the thread started is still running, like a dev server or
              a subagent.
            </li>
            <li>
              Nothing is uncommitted or unpushed, and no PR is still open.
            </li>
            <li>
              If the thread has its own worktree, nothing worth keeping exists
              only there.
            </li>
          </ul>
          <p className="mb-4">
            They sound similar, but I use them at different moments.
          </p>
          <p className="mb-4">
            <strong>check-archive</strong> is for when I just want to know if
            the work is done. Sometimes I plan to move the thread on to a side
            topic, because the context it already has is useful there, and I want
            to make sure nothing gets left behind first.
          </p>
          <p className="mb-4">
            <strong>if-archive</strong> is the regular one. I suspect
            everything’s done, but I want a double check before the thread goes
            away.
          </p>
          <p className="mb-4">
            <strong>to-archive</strong> comes after if-archive flags something
            major. I want to inspect that work myself, and maybe go a few more
            rounds until it meets my expectations. Then I’ll probably run
            if-archive again.
          </p>
          <p className="mb-4">
            <strong>force-archive</strong> comes after if-archive flags
            something minor, where I know the agent will do exactly what I want.
            The usual case is code that isn’t committed or pushed yet. I say
            full send and force-archive, and I’m done with that thread.
          </p>

          <h2 className={h2ClassName}>3. summary</h2>
          <p className="mb-4">
            After I’ve been deep in one or two demanding threads, I open another
            older thread, read the result, and have no idea what’s happening
            anymore.
          </p>
          <p className="mb-4">
            <InlineCode>/summary</InlineCode> gives me the gist: what I wanted,
            where it ended up, and what’s still open. It’s about 150 words, so I
            can read it in half a minute and pick the thread back up.
          </p>

          <h2 className={h2ClassName}>4. export</h2>
          <p className="mb-4">
            <InlineCode>/export</InlineCode> saves a whole thread as one Markdown
            file, with every message, tool call and tool output. I use it for
            two things.
          </p>
          <p className="mb-4">
            The first is sharing a thread with someone else. If you do this,
            read through the file before you send it. Tool output can contain
            keys and other things you didn’t mean to share.
          </p>
          <p className="mb-4">
            The second is looking at how a thread developed. With everything in
            one file, an agent can analyze the whole conversation pretty well
            and figure out what it could do better next time.
          </p>

          <h2 className={h2ClassName}>5. explore</h2>
          <p className="mb-4">
            I ask a lot more open-ended questions lately, and often the answer
            isn’t proactive or exploratory enough.{" "}
            <InlineCode>/explore</InlineCode> explicitly nudges Claude in that
            direction. It has to work out what I’m really asking, give an actual
            opinion, make the strongest case against it, and end with a thread
            or two worth exploring next.
          </p>
          <p className="mb-4">
            I usually don’t have to call it. It triggers by itself on questions
            like “how should I think about…”, “what do you think I should do”
            and “is it worth…”.
          </p>

          <h2 className={h2ClassName}>6. retro</h2>
          <p className="mb-4">
            The other thing I do a lot more now is look back. I kept asking
            Claude how I could have done better over some stretch of time, so
            that became a skill too.
          </p>
          <p className="mb-4">
            <InlineCode>/retro</InlineCode> takes a time frame, like{" "}
            <InlineCode>/retro 7d</InlineCode>. It goes through my threads and
            commits from that period, then gives me a gist and at most three
            suggestions. Each one needs a number or a specific thread behind it,
            so I don’t get generic advice like “take more breaks”.
          </p>

          <h2 className={h2ClassName}>Bonus: give your skills a prefix</h2>
          <p className="mb-4">
            I have so many skills and commands installed that searching for my
            own got difficult, and I kept confusing them with others. So the
            ones I made all start with <InlineCode>mine:</InlineCode>. I type{" "}
            <InlineCode>/mine:</InlineCode> first, and the list narrows down to
            just those.
          </p>
          <p className="mb-4">
            The prefix is the name of a small plugin that holds the skills. This
            is how mine is laid out:
          </p>
          <CodeBlock language="text" code={mineFolder} />
          <p className="mb-4">
            It’s a nice little UX thing, and it takes a minute to set up.
          </p>
        </article>
        <BlogFooter url={mediumUrl} />
      </BlogLayout>
    </>
  );
}
