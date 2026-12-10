import { BlogFooter } from "../../blogs/blog-footer";
import { BlogHeader } from "../../blogs/BlogHeader";
import { BlogLayout } from "../../blogs/BlogLayout";
import { CodeBlock } from "../../blogs/code-block";
import { InlineCode } from "../../blogs/inline-code";

const title = "Why Is That One Image So Bright? A Breakdown of HDR";

const route = "why-is-that-one-image-so-bright-a-breakdown-of-hdr";
// The hero is a gain-map HDR JPEG. Serve it as-is: re-encoding drops the gain map.
const heroImg = `/${route}/hero.jpg`;
const mediumUrl =
  "https://medium.com/@yu.cao20041208/why-is-that-one-image-so-bright-a-breakdown-of-hdr-81c77ff70eea";
const hdrLogoUrl =
  "https://media.licdn.com/dms/image/v2/D5622AQFryKu_PkenOA/feedshare-shrink_800/B56Z5NT435GgAc-/0/1779413520608?e=2147483647&v=beta&t=wanrMXauFu-VZis5nUfcp2_7EKeBk-6s38vTBCVqbV8";

const description =
  "That photo that suddenly outshines your whole screen is HDR. What it is, how to render it in code, and when to use it.";

const h2ClassName = "font-serif text-3xl font-bold mt-10 mb-4 tracking-tight";
const h3ClassName = "font-serif text-2xl font-bold mt-8 mb-4 tracking-tight";
const listClassName = "list-disc pl-6 mb-4 space-y-2";
const linkClassName = "text-sepia dark:text-dark-sepia underline";

const showImageSwiftCode = `// SwiftUI
Image("photo")
    .allowedDynamicRange(.high)

// UIKit
imageView.preferredImageDynamicRange = .high`;

const showImageCssCode = `@media (dynamic-range: high) {
  .hero img {
    dynamic-range-limit: no-limit;
  }
}`;

const metalCode = `metalLayer.wantsExtendedDynamicRangeContent = true
metalLayer.pixelFormat = .rgba16Float
metalLayer.colorspace = CGColorSpace(name: CGColorSpace.extendedLinearDisplayP3)`;

const webGpuCode = `context.configure({
  device,
  format: "rgba16float",
  toneMapping: { mode: "extended" },
});`;

const constrainedSwiftCode = `Image("thumbnail")
    .allowedDynamicRange(.constrainedHigh)`;

const constrainedCssCode = `.feed img {
  dynamic-range-limit: constrained;
}`;

const sources = [
  {
    label: "Supporting HDR images in your app (Apple)",
    href: "https://developer.apple.com/documentation/uikit/supporting-hdr-images-in-your-app",
  },
  {
    label: "allowedDynamicRange(_:) (Apple)",
    href: "https://developer.apple.com/documentation/swiftui/image/alloweddynamicrange(_:)",
  },
  {
    label: "Support HDR images in your app, WWDC23",
    href: "https://developer.apple.com/videos/play/wwdc2023/10181",
  },
  {
    label: "Explore EDR on iOS, WWDC22",
    href: "https://developer.apple.com/videos/play/wwdc2022/10113/",
  },
  {
    label: "Using color spaces to display HDR content (Apple)",
    href: "https://developer.apple.com/documentation/metal/using-color-spaces-to-display-hdr-content",
  },
  {
    label: "Adopting advancements in HDR image rendering (Apple)",
    href: "https://developer.apple.com/documentation/coregraphics/adopting-advancements-in-hdr-image-rendering",
  },
  {
    label: "dynamic-range-limit (MDN)",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS/dynamic-range-limit",
  },
  {
    label: "dynamic-range-limit support (Can I use)",
    href: "https://caniuse.com/mdn-css_properties_dynamic-range-limit",
  },
  {
    label: "New in WebGPU 129: HDR canvas tone mapping (Chrome)",
    href: "https://developer.chrome.com/blog/new-in-webgpu-129",
  },
  {
    label: "Ultra HDR image format (Android)",
    href: "https://developer.android.com/media/platform/hdr-image-format",
  },
];

export function WhyIsThatOneImageSoBrightABreakdownOfHdr() {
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
          date="December 9, 2026"
          heroImgSrc={heroImg}
          heroImgAlt="A grid of dim grey tiles with one tile in the middle glowing far brighter than the rest"
        />
        <article className="prose prose-lg max-w-none font-sans dark:prose-invert">
          <p className="mb-4">
            <em>{description}</em>
          </p>
          <p className="mb-4">
            Have you ever been scrolling along and, all of a sudden, one image
            or icon is so bright that it overshadows everything around it? The
            white in it is whiter than the white of the page. The rest of the
            screen looks grey next to it. And you wonder what is going on.
          </p>
          <p className="mb-4">
            Your screen is not broken. That image is HDR, and everything around
            it is not.
          </p>
          <p className="mb-4">
            The picture above is a real HDR image. On a recent phone or an HDR
            laptop screen, its middle tile is brighter than anything else on
            this page. For a second example, open{" "}
            <a className={linkClassName} href={hdrLogoUrl}>
              this logo
            </a>{" "}
            and compare its white to the white around it. If either looks
            ordinary, your screen or browser is showing it in SDR.
          </p>

          <h2 className={h2ClassName}>What HDR is</h2>
          <p className="mb-4">
            Dynamic range is the gap between the darkest and brightest thing a
            screen can show. For decades everything was built for{" "}
            <strong>standard dynamic range (SDR)</strong>: displays of roughly
            100 nits, 8 bits per colour channel, and a rule that the value{" "}
            <InlineCode>1.0</InlineCode> means "white". There is nothing above
            it. A sheet of paper and the sun glinting off a car both come out as
            the same white.
          </p>
          <p className="mb-4">
            <strong>High dynamic range (HDR)</strong> removes that ceiling.
            White stays where it was, and the glint is allowed to be several
            times brighter. The extra room above white is called{" "}
            <strong>headroom</strong>, and it is the one idea to hold on to.
          </p>
          <p className="mb-4">
            That explains the opening. Your phone keeps its interface at SDR
            white, well below what the panel can do. When an HDR image shows up,
            it uses the headroom. The image is not making the page dimmer. It is
            going brighter than the page is allowed to.
          </p>
          <p className="mb-4">HDR usually comes with four ingredients:</p>
          <ul className={listClassName}>
            <li>
              <strong>Transfer function:</strong> SDR uses gamma (sRGB, Rec.
              709). HDR uses PQ or HLG.
            </li>
            <li>
              <strong>Colour gamut:</strong> SDR uses sRGB / Rec. 709. HDR uses
              Display P3 or Rec. 2020.
            </li>
            <li>
              <strong>Bit depth:</strong> SDR is typically 8-bit. HDR video is
              typically 10-bit or more, but a gain-map photo can be an 8-bit
              image plus an 8-bit gain map.
            </li>
            <li>
              <strong>Metadata:</strong> SDR has none. HDR has static (HDR10) or
              dynamic (HDR10+, Dolby Vision).
            </li>
          </ul>
          <p className="mb-4">
            The transfer function is the curve that turns stored numbers into
            light. <strong>PQ</strong> is absolute: each value means a specific
            brightness, up to 10,000 nits. <strong>HLG</strong> is relative, so
            the same signal still looks fine on an SDR screen.
          </p>
          <p className="mb-4">
            Two things get mistaken for HDR. Wide gamut (Display P3) gives you
            more saturated colours, which is separate from more brightness. And
            the crunchy, over-processed "HDR photos" of the 2010s were bright
            scenes squeezed into SDR files, so they never went above white at
            all.
          </p>

          <h3 className={h3ClassName}>Where HDR images come from</h3>
          <p className="mb-4">
            Most HDR photos today are an ordinary SDR picture with a{" "}
            <strong>gain map</strong> attached: a second, low-resolution image
            that says how much brighter each region should get on a screen with
            headroom. An SDR screen ignores it. An HDR screen applies as much as
            it has room for. Apple calls this Adaptive HDR and Android calls it
            Ultra HDR, and both now write the same ISO 21496-1 metadata. Your
            phone camera has probably been producing these for years.
          </p>

          <h2 className={h2ClassName}>Rendering HDR</h2>
          <p className="mb-4">
            A display with headroom does not always hand it out by default.
            Native views, and anything you draw yourself, have to ask for it.
            Web images are the exception: they show as HDR unless something
            limits them.
          </p>

          <h3 className={h3ClassName}>Showing an HDR image</h3>
          <p className="mb-4">On iOS 17 and later:</p>
          <CodeBlock language="swift" code={showImageSwiftCode} />
          <p className="mb-4">
            On the web an HDR image needs no opt-in, because{" "}
            <InlineCode>dynamic-range-limit</InlineCode> starts at{" "}
            <InlineCode>no-limit</InlineCode>. You only write it to lift a limit
            set higher up the page:
          </p>
          <CodeBlock language="css" code={showImageCssCode} />
          <p className="mb-4">
            <InlineCode>dynamic-range-limit</InlineCode> shipped in Chrome 136.
            Firefox does not support it and the compatibility tables disagree
            about Safari, so treat it as progressive enhancement.
          </p>
          <p className="mb-4">
            The rule that catches everyone:{" "}
            <strong>these flags permit HDR, they do not create it.</strong>{" "}
            Point them at an ordinary sRGB JPEG and nothing happens. The source
            has to be HDR already. Video is the easy case, since an HLG or Dolby
            Vision file in <InlineCode>AVPlayer</InlineCode> or a{" "}
            <InlineCode>{"<video>"}</InlineCode> tag plays as HDR with no flag
            at all.
          </p>

          <h3 className={h3ClassName}>Drawing HDR yourself</h3>
          <p className="mb-4">
            If you are rendering your own pixels, HDR means working in floating
            point, where a colour component can be greater than 1.0. Games have
            done their lighting this way for two decades, then squeezed the
            result back into SDR at the end of each frame. What is newer is
            sending the values above 1.0 straight to the screen.
          </p>
          <p className="mb-4">With Metal, on iOS 16 and later:</p>
          <CodeBlock language="swift" code={metalCode} />
          <p className="mb-4">
            Now <InlineCode>1.0</InlineCode> in your shader is SDR white and{" "}
            <InlineCode>2.0</InlineCode> is twice as bright. iOS 26 adds{" "}
            <InlineCode>CALayer.preferredDynamicRange</InlineCode>, which does
            the same for any layer.
          </p>
          <p className="mb-4">With WebGPU, since Chrome 129:</p>
          <CodeBlock language="javascript" code={webGpuCode} />

          <h3 className={h3ClassName}>Headroom moves</h3>
          <p className="mb-4">
            Headroom is not a fixed number. It depends on the panel and on the
            current screen brightness. Turn your phone all the way up outdoors
            and there is little room left above white, so the same HDR photo
            barely stands out. On iOS you can read the current value from{" "}
            <InlineCode>UIScreen.currentEDRHeadroom</InlineCode>, and a renderer
            should use it to decide what happens to a value of 50.0 on a display
            that tops out at 4.0.
          </p>

          <h2 className={h2ClassName}>Applications</h2>

          <h3 className={h3ClassName}>Making real scenes look real</h3>
          <p className="mb-4">
            This is what HDR was built for. A sunset where the sun is brighter
            than the clouds. Chrome on a car that glints. A candle in a dark
            room that looks lit. The brightest parts of the picture finally
            differ from the merely white parts.
          </p>

          <h3 className={h3ClassName}>Catching the eye</h3>
          <p className="mb-4">
            This is the effect from the opening, used on purpose. An HDR element
            next to SDR content wins attention every time, because nothing else
            on screen is able to match it. That makes it tempting for:
          </p>
          <ul className={listClassName}>
            <li>
              <strong>Thumbnails and ads</strong> competing in a feed.
            </li>
            <li>
              <strong>Icons and badges</strong> that should be noticed first.
            </li>
            <li>
              <strong>Highlights in an interface</strong>, like a glow on the
              one button that matters, or a scan line over a camera view.
            </li>
            <li>
              <strong>Games and 3D scenes</strong>, where the sun, fire and neon
              can be brighter than the menu drawn over them.
            </li>
          </ul>
          <p className="mb-4">
            You do not need a photo for this. Anything you draw with a value
            above 1.0 will stand out the same way.
          </p>

          <h3 className={h3ClassName}>Knowing when to hold back</h3>
          <p className="mb-4">
            The trick stops working when everyone uses it, and a feed where
            every post is at full brightness is tiring to look at. Both
            platforms give you a middle setting for that reason:
          </p>
          <CodeBlock language="swift" code={constrainedSwiftCode} />
          <CodeBlock language="css" code={constrainedCssCode} />
          <p className="mb-4">
            A sensible default is to constrain HDR in grids and feeds, and give
            full headroom to the one image the user has opened. If your site
            shows images uploaded by other people,{" "}
            <InlineCode>dynamic-range-limit: standard</InlineCode> is also how
            you stop a single upload from outshining your whole page.
          </p>

          <h2 className={h2ClassName}>The short version</h2>
          <p className="mb-4">
            HDR is room above white. Content has to carry the extra brightness,
            the view has to be given permission to show it, and the display
            decides moment to moment how much room there is. That bright image
            in your feed had all three.
          </p>

          <h2 className={h2ClassName}>Sources</h2>
          <ul className={listClassName}>
            {sources.map((source) => (
              <li key={source.href}>
                <a className={linkClassName} href={source.href}>
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </article>
        <BlogFooter url={mediumUrl} />
      </BlogLayout>
    </>
  );
}
