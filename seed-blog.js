// Script to seed sample blog posts for testing
// Run with: node seed-blog.js

const { MongoClient, ObjectId } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function seedBlogPosts() {
  try {
    await client.connect();
    const db = client.db("GlamUpDB");
    const blogCollection = db.collection("blog");

    // Delete existing blog posts to replace with updated content
    const existingPosts = await blogCollection.countDocuments();
    if (existingPosts > 0) {
      await blogCollection.deleteMany({});
      console.log(`🗑️  Deleted ${existingPosts} existing blog posts.`);
    }

    const samplePosts = [
      {
        title: "10 Essential Makeup Tips for Beginners",
        excerpt: "Starting your makeup journey? Here are the top 10 tips every beginner should know to create flawless looks.",
        content: `
          <p style="font-size: 18px; color: #666; margin-bottom: 30px;">Starting your makeup journey can feel overwhelming with countless products and techniques to learn. Whether you're a complete beginner or looking to refine your skills, these essential tips will help you build a solid foundation for creating beautiful, long-lasting makeup looks.</p>
          
          <h2>1. Start with a Clean Canvas</h2>
          <p>Always begin with a clean, moisturized face. This ensures your makeup applies smoothly and lasts longer. Here's your pre-makeup routine:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Cleanse:</strong> Use a gentle cleanser suitable for your skin type to remove dirt and oil</li>
            <li><strong>Tone:</strong> Apply a toner to balance your skin's pH levels and prepare it for moisturizer</li>
            <li><strong>Moisturize:</strong> Use a lightweight, non-greasy moisturizer that absorbs quickly</li>
            <li><strong>Prime:</strong> Apply a primer to create a smooth base, minimize pores, and extend makeup wear</li>
          </ul>
          <p><strong>Pro Tip:</strong> Wait 2-3 minutes after applying moisturizer before starting your makeup to allow it to fully absorb.</p>
          
          <h2>2. Invest in Good Brushes</h2>
          <p>Quality brushes make a huge difference in application and final results. While you don't need a full set immediately, start with these essentials:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Foundation Brush or Beauty Blender:</strong> For seamless foundation application</li>
            <li><strong>Powder Brush:</strong> Large, fluffy brush for setting powder</li>
            <li><strong>Eyeshadow Brushes:</strong> A flat brush for packing color and a fluffy brush for blending</li>
            <li><strong>Blush Brush:</strong> Angled or rounded brush for natural-looking blush application</li>
            <li><strong>Concealer Brush:</strong> Small, precise brush for under-eye and spot concealing</li>
          </ul>
          <p><strong>Maintenance:</strong> Clean your brushes weekly with a gentle brush cleanser to prevent bacteria buildup and maintain their performance.</p>
          
          <h2>3. Find Your Perfect Foundation Match</h2>
          <p>Finding the right foundation shade is crucial for a natural look. Follow these steps:</p>
          <ol style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Test in Natural Light:</strong> Always test foundation shades on your jawline in natural daylight, not store lighting</li>
            <li><strong>Match Your Neck:</strong> The perfect shade should blend seamlessly between your face and neck</li>
            <li><strong>Consider Undertones:</strong> Determine if you have warm (yellow/golden), cool (pink/blue), or neutral undertones</li>
            <li><strong>Test Multiple Shades:</strong> Try 2-3 shades closest to your skin tone and see which disappears into your skin</li>
            <li><strong>Check in Different Lighting:</strong> View the shade in both natural and indoor lighting before purchasing</li>
          </ol>
          <p><strong>Common Mistake:</strong> Testing foundation on your hand or wrist - these areas often have different tones than your face.</p>
          
          <h2>4. Blend, Blend, Blend</h2>
          <p>Blending is the secret to natural-looking makeup. Here's how to master it:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Foundation:</strong> Use a damp beauty blender in a bouncing motion, or a brush in circular motions</li>
            <li><strong>Concealer:</strong> Blend edges with a small brush or your ring finger (it has the lightest touch)</li>
            <li><strong>Eyeshadow:</strong> Use a clean blending brush to soften edges and create seamless transitions</li>
            <li><strong>Blush:</strong> Blend upward and outward toward your temples for a natural flush</li>
          </ul>
          <p><strong>Time Investment:</strong> Don't rush blending - spending an extra 2-3 minutes on blending can transform your entire look.</p>
          
          <h2>5. Set Your Makeup</h2>
          <p>Setting your makeup ensures it stays in place all day. Use these techniques:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Setting Powder:</strong> Apply a translucent powder to T-zone (forehead, nose, chin) to control shine</li>
            <li><strong>Setting Spray:</strong> Mist your face from 8-10 inches away in an X and T pattern for even distribution</li>
            <li><strong>Baking Technique:</strong> For extra-long wear, apply powder under eyes and on T-zone, let sit 5-10 minutes, then brush away excess</li>
          </ul>
          <p><strong>For Different Skin Types:</strong> Oily skin benefits from powder, while dry skin may prefer just a setting spray to avoid cakiness.</p>
          
          <h2>6. Less is More</h2>
          <p>Start with less product and build up gradually. This approach prevents over-application and creates a more natural finish:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Foundation:</strong> Start with a small amount (pea-sized) and add more only where needed</li>
            <li><strong>Blush:</strong> Apply lightly and build intensity - you can always add more, but removing excess is difficult</li>
            <li><strong>Eyeshadow:</strong> Build color gradually, especially with bold or dark shades</li>
            <li><strong>Highlighter:</strong> A little goes a long way - apply sparingly to high points of your face</li>
          </ul>
          <p><strong>Remember:</strong> It's easier to add more product than to remove excess, so start conservatively.</p>
          
          <h2>7. Practice Makes Perfect</h2>
          <p>Don't be discouraged if your first attempts aren't perfect. Here's how to improve:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Practice Before Events:</strong> Try new looks when you have time, not right before an important occasion</li>
            <li><strong>Take Photos:</strong> Document your looks to see what works and what needs improvement</li>
            <li><strong>Watch Tutorials:</strong> Follow along with makeup tutorials to learn new techniques</li>
            <li><strong>Experiment:</strong> Try different products and techniques to find what works best for you</li>
            <li><strong>Be Patient:</strong> Makeup skills develop over time - even professionals started as beginners</li>
          </ul>
          <p><strong>Progression:</strong> Start with simple, everyday looks and gradually try more complex techniques as you gain confidence.</p>
          
          <h2>8. Know Your Skin Type</h2>
          <p>Understanding your skin type helps you choose the right products for optimal results:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Oily Skin:</strong> Use oil-free, matte foundations and setting powders. Look for products labeled "non-comedogenic"</li>
            <li><strong>Dry Skin:</strong> Choose hydrating foundations with dewy finishes. Use cream-based products and avoid excessive powder</li>
            <li><strong>Combination Skin:</strong> Use different products on different areas - matte on T-zone, hydrating on cheeks</li>
            <li><strong>Sensitive Skin:</strong> Look for fragrance-free, hypoallergenic products and always patch test new items</li>
            <li><strong>Normal Skin:</strong> You can experiment with various formulas, but still choose based on desired finish</li>
          </ul>
          <p><strong>Seasonal Changes:</strong> Your skin type may change with seasons - adjust your products accordingly.</p>
          
          <h2>9. Remove Makeup Before Bed</h2>
          <p>Always remove your makeup before sleeping to keep your skin healthy and prevent breakouts. Here's the proper routine:</p>
          <ol style="line-height: 1.8; margin-left: 20px;">
            <li><strong>First Cleanse:</strong> Use an oil-based cleanser or micellar water to break down makeup</li>
            <li><strong>Second Cleanse:</strong> Follow with a water-based cleanser to remove any remaining residue</li>
            <li><strong>Eye Makeup:</strong> Use a gentle eye makeup remover for waterproof products</li>
            <li><strong>Moisturize:</strong> Apply your nighttime skincare routine after cleansing</li>
          </ol>
          <p><strong>Why It Matters:</strong> Sleeping in makeup can clog pores, cause breakouts, accelerate aging, and prevent your skin from repairing overnight.</p>
          
          <h2>10. Have Fun!</h2>
          <p>Makeup is about self-expression and creativity. Remember:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>No Rules:</strong> There are no strict rules in makeup - experiment and find what makes you feel confident</li>
            <li><strong>Express Yourself:</strong> Use makeup as a form of art and self-expression</li>
            <li><strong>Learn from Mistakes:</strong> Every mistake is a learning opportunity</li>
            <li><strong>Build Your Collection Gradually:</strong> You don't need everything at once - build your collection over time</li>
            <li><strong>Enjoy the Process:</strong> Makeup application can be a relaxing, creative ritual</li>
          </ul>
          <p><strong>Final Thought:</strong> The best makeup look is one that makes you feel confident and beautiful. Trust your instincts and enjoy the journey!</p>
          
          <h2 style="margin-top: 40px;">Quick Reference Checklist</h2>
          <p>Before starting your makeup routine, ensure you have:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li>✓ Clean, moisturized skin</li>
            <li>✓ Primer (optional but recommended)</li>
            <li>✓ Foundation matching your skin tone</li>
            <li>✓ Concealer for blemishes and under-eye circles</li>
            <li>✓ Setting powder or spray</li>
            <li>✓ Basic brushes or beauty blender</li>
            <li>✓ Good lighting (natural light is best)</li>
            <li>✓ Clean brushes and tools</li>
          </ul>
        `,
        image: "images/banner.jpeg",
        date: new Date()
      },
      {
        title: "The Ultimate Guide to Choosing the Right Foundation",
        excerpt: "Finding the perfect foundation can be overwhelming. Learn how to choose the right shade, formula, and finish for your skin type.",
        content: `
          <p style="font-size: 18px; color: #666; margin-bottom: 30px;">Foundation is the base of any makeup look, and finding the perfect one can feel like searching for a needle in a haystack. With countless formulas, shades, and finishes available, this comprehensive guide will help you navigate the world of foundation and find your perfect match.</p>
          
          <h2>Understanding Your Skin Type</h2>
          <p>Before choosing a foundation, it's crucial to understand your skin type. This determines which formula will work best for you:</p>
          
          <h3>Oily Skin</h3>
          <p>If you have oily skin, you'll want foundations that control shine and stay put:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Best Formulas:</strong> Matte, oil-free, or long-wear foundations</li>
            <li><strong>Finish:</strong> Matte or semi-matte</li>
            <li><strong>Key Ingredients:</strong> Look for salicylic acid or clay-based formulas</li>
            <li><strong>Application:</strong> Use a matte primer first, apply foundation with a brush or sponge, then set with powder</li>
            <li><strong>Brand Recommendations:</strong> Look for foundations specifically labeled "for oily skin" or "oil-control"</li>
          </ul>
          
          <h3>Dry Skin</h3>
          <p>Dry skin needs hydration and moisture:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Best Formulas:</strong> Hydrating, dewy, or cream foundations</li>
            <li><strong>Finish:</strong> Dewy, satin, or luminous</li>
            <li><strong>Key Ingredients:</strong> Hyaluronic acid, glycerin, or oil-based formulas</li>
            <li><strong>Application:</strong> Moisturize well first, use a hydrating primer, apply with a damp sponge for a dewy finish</li>
            <li><strong>Avoid:</strong> Powder foundations and excessive setting powder</li>
          </ul>
          
          <h3>Combination Skin</h3>
          <p>Combination skin requires a balanced approach:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Best Formulas:</strong> Satin finish foundations that aren't too matte or too dewy</li>
            <li><strong>Strategy:</strong> Use different techniques on different areas - matte on T-zone, dewy on cheeks</li>
            <li><strong>Application:</strong> Apply matte primer to T-zone, hydrating primer to dry areas, then use a balanced foundation</li>
            <li><strong>Setting:</strong> Only set the T-zone with powder, leave other areas with natural finish</li>
          </ul>
          
          <h3>Sensitive Skin</h3>
          <p>If you have sensitive skin, take extra care:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Best Formulas:</strong> Fragrance-free, hypoallergenic, mineral-based foundations</li>
            <li><strong>Key Features:</strong> Non-comedogenic, dermatologist-tested</li>
            <li><strong>Testing:</strong> Always patch test on your jawline for 24-48 hours before full application</li>
            <li><strong>Avoid:</strong> Heavy fragrances, alcohol, and harsh chemicals</li>
          </ul>
          
          <h2>Finding Your Perfect Shade</h2>
          <p>Matching your foundation shade is both an art and a science. Follow these detailed steps:</p>
          
          <h3>Step 1: Determine Your Undertone</h3>
          <p>Your undertone is the subtle color beneath your skin's surface. There are three types:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Warm Undertones:</strong> Your skin has yellow, golden, or peachy hues. Veins appear greenish, gold jewelry looks better on you</li>
            <li><strong>Cool Undertones:</strong> Your skin has pink, red, or bluish hues. Veins appear blue, silver jewelry looks better on you</li>
            <li><strong>Neutral Undertones:</strong> A mix of both. Veins appear blue-green, both gold and silver jewelry look good</li>
          </ul>
          
          <h3>Step 2: Test in Natural Light</h3>
          <p>Store lighting can be deceiving. Always test foundation in natural daylight:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li>Test on your jawline, not your hand or wrist</li>
            <li>Apply a stripe of 2-3 shades that seem close to your skin tone</li>
            <li>The perfect match should "disappear" into your skin</li>
            <li>Check the match in both direct sunlight and shade</li>
            <li>If possible, step outside the store to check in natural light</li>
          </ul>
          
          <h3>Step 3: Consider Seasonal Changes</h3>
          <p>Your skin tone may change with seasons:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li>You may need a slightly darker shade in summer</li>
            <li>Lighter shade in winter when you have less sun exposure</li>
            <li>Consider having 2-3 shades for different times of year</li>
            <li>Mix shades to create your perfect match year-round</li>
          </ul>
          
          <h3>Step 4: Match to Your Neck</h3>
          <p>The goal is seamless blending between face and neck:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li>Your foundation should match where your face and neck meet</li>
            <li>Avoid a "mask" effect where your face is a different color than your neck</li>
            <li>Blend foundation down your neck for a natural look</li>
          </ul>
          
          <h2>Choosing the Right Formula</h2>
          <p>Foundation formulas vary in coverage, texture, and wear time. Here's a detailed breakdown:</p>
          
          <h3>Liquid Foundation</h3>
          <p>The most popular and versatile option:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Coverage:</strong> Buildable from light to full</li>
            <li><strong>Best For:</strong> Most skin types, everyday wear</li>
            <li><strong>Application:</strong> Brush, sponge, or fingers</li>
            <li><strong>Finish:</strong> Can be matte, dewy, or satin depending on formula</li>
            <li><strong>Wear Time:</strong> 6-12 hours depending on formula</li>
            <li><strong>Pros:</strong> Versatile, easy to blend, natural finish</li>
            <li><strong>Cons:</strong> Can transfer, may need touch-ups for oily skin</li>
          </ul>
          
          <h3>Powder Foundation</h3>
          <p>Great for oily skin and quick application:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Coverage:</strong> Light to medium, buildable</li>
            <li><strong>Best For:</strong> Oily skin, quick touch-ups, hot climates</li>
            <li><strong>Application:</strong> Brush or sponge</li>
            <li><strong>Finish:</strong> Matte</li>
            <li><strong>Wear Time:</strong> 4-8 hours</li>
            <li><strong>Pros:</strong> Controls oil, quick application, portable</li>
            <li><strong>Cons:</strong> Can look cakey on dry skin, limited shade range</li>
          </ul>
          
          <h3>Cream Foundation</h3>
          <p>Full coverage for special occasions:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Coverage:</strong> Full, high coverage</li>
            <li><strong>Best For:</strong> Special events, photography, covering imperfections</li>
            <li><strong>Application:</strong> Brush or sponge</li>
            <li><strong>Finish:</strong> Satin to matte</li>
            <li><strong>Wear Time:</strong> 8-12 hours</li>
            <li><strong>Pros:</strong> High coverage, long-lasting, great for photos</li>
            <li><strong>Cons:</strong> Can feel heavy, may look cakey if over-applied</li>
          </ul>
          
          <h3>Stick Foundation</h3>
          <p>Convenient and portable:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Coverage:</strong> Medium to full, buildable</li>
            <li><strong>Best For:</strong> Travel, on-the-go touch-ups, combination skin</li>
            <li><strong>Application:</strong> Direct application, then blend with brush or sponge</li>
            <li><strong>Finish:</strong> Satin to matte</li>
            <li><strong>Wear Time:</strong> 6-10 hours</li>
            <li><strong>Pros:</strong> Portable, easy to use, good coverage</li>
            <li><strong>Cons:</strong> Can be drying, may need warming up for smooth application</li>
          </ul>
          
          <h3>Cushion Foundation</h3>
          <p>Lightweight and dewy:</p>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Coverage:</strong> Light to medium</li>
            <li><strong>Best For:</strong> Dry skin, natural everyday looks</li>
            <li><strong>Application:</strong> Sponge applicator included</li>
            <li><strong>Finish:</strong> Dewy, natural</li>
            <li><strong>Wear Time:</strong> 4-6 hours</li>
            <li><strong>Pros:</strong> Lightweight, natural finish, portable</li>
            <li><strong>Cons:</strong> May not last all day, limited coverage</li>
          </ul>
          
          <h2>Understanding Finish Options</h2>
          <p>The finish determines how your foundation looks on the skin:</p>
          
          <h3>Matte Finish</h3>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li>No shine, completely flat finish</li>
            <li>Best for: Oily skin, photography, long events</li>
            <li>Controls oil and shine throughout the day</li>
            <li>Can look flat or mask-like if over-applied</li>
          </ul>
          
          <h3>Dewy Finish</h3>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li>Luminous, glowing, hydrated appearance</li>
            <li>Best for: Dry skin, natural looks, daytime wear</li>
            <li>Adds radiance and youthfulness</li>
            <li>May emphasize pores or look too shiny on oily skin</li>
          </ul>
          
          <h3>Satin Finish</h3>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li>Natural, balanced between matte and dewy</li>
            <li>Best for: Most skin types, everyday wear</li>
            <li>Most versatile and universally flattering</li>
            <li>Provides natural-looking coverage</li>
          </ul>
          
          <h2>Application Techniques</h2>
          <p>How you apply foundation affects the final result:</p>
          
          <h3>Beauty Blender/Sponge</h3>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Best For:</strong> Natural, seamless finish</li>
            <li><strong>Technique:</strong> Dampen sponge, use bouncing/stippling motion</li>
            <li><strong>Result:</strong> Light to medium coverage, dewy finish</li>
            <li><strong>Tip:</strong> Always use a damp sponge - it prevents product absorption and creates better blending</li>
          </ul>
          
          <h3>Foundation Brush</h3>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Best For:</strong> More coverage, precise application</li>
            <li><strong>Technique:</strong> Use circular motions or stippling</li>
            <li><strong>Result:</strong> Medium to full coverage</li>
            <li><strong>Tip:</strong> Always blend edges to avoid streaks</li>
          </ul>
          
          <h3>Fingers</h3>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Best For:</strong> Quick application, natural finish</li>
            <li><strong>Technique:</strong> Dot foundation on face, blend with fingertips</li>
            <li><strong>Result:</strong> Light coverage, natural look</li>
            <li><strong>Tip:</strong> Use your ring finger for the lightest touch, especially around eyes</li>
          </ul>
          
          <h2>Common Foundation Mistakes to Avoid</h2>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Wrong Shade:</strong> Testing on hand instead of jawline, not checking in natural light</li>
            <li><strong>Over-Application:</strong> Using too much product, creating a mask-like appearance</li>
            <li><strong>Not Blending:</strong> Forgetting to blend down the neck, leaving visible lines</li>
            <li><strong>Wrong Formula:</strong> Using matte foundation on dry skin, or dewy on oily skin</li>
            <li><strong>Skipping Primer:</strong> Not using primer, causing foundation to slide or separate</li>
            <li><strong>Not Setting:</strong> Forgetting to set foundation, leading to transfer and shorter wear</li>
            <li><strong>Using Expired Product:</strong> Foundation can expire and cause skin issues</li>
          </ul>
          
          <h2>Foundation Maintenance Tips</h2>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li>Store foundation in a cool, dry place away from direct sunlight</li>
            <li>Check expiration dates - most foundations last 12-24 months after opening</li>
            <li>Keep applicators and brushes clean to prevent bacteria</li>
            <li>Shake liquid foundations before use to ensure even consistency</li>
            <li>Replace foundation if it changes color, smell, or texture</li>
          </ul>
          
          <h2>Final Recommendations</h2>
          <p>When shopping for foundation:</p>
          <ol style="line-height: 1.8; margin-left: 20px;">
            <li>Know your skin type and undertone before shopping</li>
            <li>Get samples when possible to test at home</li>
            <li>Test in natural light before purchasing</li>
            <li>Consider your lifestyle and how long you need coverage to last</li>
            <li>Don't be afraid to mix shades or formulas to create your perfect match</li>
            <li>Invest in good tools - they make a significant difference</li>
            <li>Remember that the best foundation is one that makes you feel confident</li>
          </ol>
          
          <p style="margin-top: 30px; font-style: italic; color: #666;">Finding your perfect foundation may take some trial and error, but with these guidelines, you're well on your way to discovering a foundation that enhances your natural beauty and makes you feel confident every day.</p>
        `,
        image: "images/foundation.jpeg",
        date: new Date(Date.now() - 86400000) // Yesterday
      },
      {
        title: "Trending Makeup Looks for 2025",
        excerpt: "Discover the hottest makeup trends for 2025, from bold colors to natural glows. Stay ahead of the beauty curve!",
        content: `
          <p style="font-size: 18px; color: #666; margin-bottom: 30px;">2025 is bringing exciting new makeup trends that blend natural beauty with bold creativity. From glass skin to graphic liners, this year's trends celebrate both minimalism and maximalism. Whether you're looking to update your everyday look or try something daring, here are the hottest makeup trends you need to know about.</p>
          
          <h2>1. Glass Skin Look</h2>
          <p>The glass skin trend continues to dominate beauty in 2025, focusing on dewy, hydrated skin with minimal coverage and maximum glow. This Korean beauty-inspired look emphasizes healthy, luminous skin.</p>
          
          <h3>How to Achieve Glass Skin:</h3>
          <ol style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Skincare First:</strong> Start with a thorough skincare routine including cleansing, toning, and multiple layers of hydration</li>
            <li><strong>Light Coverage:</strong> Use a lightweight, dewy foundation or tinted moisturizer - the goal is to enhance, not cover</li>
            <li><strong>Hydrating Primer:</strong> Apply a hydrating primer with a luminous finish</li>
            <li><strong>Strategic Highlighting:</strong> Apply liquid or cream highlighter to high points: cheekbones, nose bridge, cupid's bow, and inner corners</li>
            <li><strong>Dewy Setting Spray:</strong> Finish with a dewy setting spray to lock in the glow</li>
          </ol>
          
          <h3>Key Products:</h3>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li>Hydrating serums with hyaluronic acid</li>
            <li>Dewy finish foundations or tinted moisturizers</li>
            <li>Liquid highlighters in pearl or champagne shades</li>
            <li>Glow-boosting primers</li>
            <li>Dewy setting sprays</li>
          </ul>
          
          <h3>Pro Tips:</h3>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li>Less is more - avoid heavy powder that can mattify the glow</li>
            <li>Focus on skincare - glass skin starts with healthy, well-moisturized skin</li>
            <li>Use cream or liquid products instead of powders for a more natural glow</li>
            <li>Apply highlighter with your fingers for the most natural finish</li>
          </ul>
          
          <h2>2. Bold Graphic Eyeliner</h2>
          <p>2025 is all about creative, bold eyeliner that goes beyond the traditional cat-eye. Think geometric designs, double lines, and artistic shapes that make a statement.</p>
          
          <h3>Popular Graphic Liner Styles:</h3>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Double Wing:</strong> Two parallel wings extending from the outer corner</li>
            <li><strong>Geometric Shapes:</strong> Triangles, squares, or abstract shapes on the lid</li>
            <li><strong>Floating Liner:</strong> Liner above the crease, creating a floating effect</li>
            <li><strong>Colored Graphic Liner:</strong> Bold colors like electric blue, neon green, or vibrant purple</li>
            <li><strong>Negative Space:</strong> Liner with intentional gaps or cut-outs</li>
            <li><strong>Extended Lines:</strong> Lines that extend beyond the eye area, creating artistic shapes</li>
          </ul>
          
          <h3>How to Create Graphic Liner:</h3>
          <ol style="line-height: 1.8; margin-left: 20px;">
            <li>Start with a clean, primed eyelid</li>
            <li>Use a liquid or gel eyeliner with a fine tip brush for precision</li>
            <li>Sketch your design lightly with a pencil first if needed</li>
            <li>Apply the liner in thin strokes, building up gradually</li>
            <li>Use tape or a business card as a guide for straight lines</li>
            <li>Keep the rest of your makeup minimal to let the liner be the star</li>
          </ol>
          
          <h3>Best Products:</h3>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li>Liquid eyeliners with fine, precise tips</li>
            <li>Gel liners with angled brushes for control</li>
            <li>Colored liquid liners in bold shades</li>
            <li>Waterproof formulas for long-lasting wear</li>
          </ul>
          
          <h2>3. Monochromatic Makeup</h2>
          <p>Matching your eyeshadow, blush, and lip color creates a cohesive, modern look that's both sophisticated and easy to achieve. This trend emphasizes harmony and balance.</p>
          
          <h3>Popular Color Families:</h3>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Pink Tones:</strong> Soft pink to vibrant fuchsia across eyes, cheeks, and lips</li>
            <li><strong>Coral Shades:</strong> Warm coral and peach tones for a sun-kissed look</li>
            <li><strong>Berry Tones:</strong> Deep berry and wine shades for a bold, dramatic look</li>
            <li><strong>Terracotta:</strong> Warm, earthy tones perfect for all skin types</li>
            <li><strong>Nude/Beige:</strong> Sophisticated neutral tones for an understated elegance</li>
          </ul>
          
          <h3>How to Create a Monochromatic Look:</h3>
          <ol style="line-height: 1.8; margin-left: 20px;">
            <li>Choose your color family based on your skin tone and preference</li>
            <li>Apply the same color (in varying intensities) to eyes, cheeks, and lips</li>
            <li>Use the lightest shade on eyes, medium on cheeks, and deepest on lips</li>
            <li>Blend well to create seamless transitions</li>
            <li>Keep the base makeup neutral to let the color shine</li>
          </ol>
          
          <h3>Pro Tips:</h3>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li>Use cream products for a more seamless, natural blend</li>
            <li>Adjust intensity - you don't need the exact same shade everywhere</li>
            <li>Consider your undertones when choosing color families</li>
            <li>This look works for both day and night - just adjust intensity</li>
          </ul>
          
          <h2>4. Glitter Accents</h2>
          <p>Subtle glitter accents add a touch of sparkle and glamour without being overwhelming. This trend is all about strategic placement for maximum impact.</p>
          
          <h3>Where to Apply Glitter:</h3>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Inner Corners:</strong> A pop of glitter in the inner corners brightens and opens the eyes</li>
            <li><strong>Eyelid Center:</strong> A concentrated spot of glitter on the center of the lid adds dimension</li>
            <li><strong>Under the Brow:</strong> Subtle glitter under the brow bone for a lifted effect</li>
            <li><strong>Lower Lash Line:</strong> A thin line of glitter along the lower lash line for a modern twist</li>
            <li><strong>Cheekbones:</strong> Glitter highlighter on the high points of the face</li>
            <li><strong>Cupid's Bow:</strong> A touch of glitter on the cupid's bow for a pouty effect</li>
          </ul>
          
          <h3>Application Techniques:</h3>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li>Use a glitter primer or mixing medium to help glitter adhere</li>
            <li>Apply with a flat brush or your finger for precise placement</li>
            <li>Start with less - you can always add more</li>
            <li>Use fine glitter for daytime, chunky glitter for evening</li>
            <li>Always use cosmetic-grade glitter, never craft glitter</li>
          </ul>
          
          <h3>Best Products:</h3>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li>Pressed glitter eyeshadows</li>
            <li>Loose glitter with mixing medium</li>
            <li>Glitter toppers for eyeshadow</li>
            <li>Glitter highlighters</li>
            <li>Glitter eyeliners</li>
          </ul>
          
          <h2>5. Natural Brows</h2>
          <p>Full, natural brows are in for 2025. The over-plucked, overly-defined brow is out - replaced with fluffy, natural-looking brows that enhance your features.</p>
          
          <h3>How to Achieve Natural Brows:</h3>
          <ol style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Let Them Grow:</strong> Stop over-plucking and let your natural brow shape emerge</li>
            <li><strong>Brush Up:</strong> Use a spoolie to brush brows upward for a fluffy look</li>
            <li><strong>Light Filling:</strong> Only fill sparse areas, not the entire brow</li>
            <li><strong>Brow Gel:</strong> Use a clear or tinted brow gel to set and define</li>
            <li><strong>Soap Brows:</strong> Try the soap brow technique for extra hold and fluffiness</li>
          </ol>
          
          <h3>Soap Brow Technique:</h3>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li>Wet a spoolie with water or setting spray</li>
            <li>Rub it on a bar of clear soap</li>
            <li>Brush brows upward and outward</li>
            <li>Let dry for a few seconds</li>
            <li>This creates a natural, fluffy, long-lasting hold</li>
          </ul>
          
          <h3>Products for Natural Brows:</h3>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li>Clear or tinted brow gels</li>
            <li>Brow pencils for light filling</li>
            <li>Brow powders for natural-looking definition</li>
            <li>Brow soaps for extra hold</li>
            <li>Brow lamination kits for a more permanent fluffy look</li>
          </ul>
          
          <h2>6. Blush Placement</h2>
          <p>2025 sees blush moving higher on the cheeks and across the nose bridge for a fresh, sun-kissed appearance reminiscent of a natural flush.</p>
          
          <h3>New Blush Placement Techniques:</h3>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>High on Cheeks:</strong> Apply blush higher than traditional placement, closer to under-eye area</li>
            <li><strong>Across Nose:</strong> Lightly sweep blush across the bridge of the nose for a sun-kissed effect</li>
            <li><strong>W-Shape:</strong> Create a W-shape across the nose and cheeks</li>
            <li><strong>Eyelids:</strong> Use blush as eyeshadow for a monochromatic look</li>
            <li><strong>Forehead:</strong> Light dusting on the temples and forehead</li>
          </ul>
          
          <h3>How to Apply Trendy Blush:</h3>
          <ol style="line-height: 1.8; margin-left: 20px;">
            <li>Start with a cream or liquid blush for the most natural finish</li>
            <li>Apply to the apples of your cheeks, then blend upward toward temples</li>
            <li>Lightly sweep across the nose bridge</li>
            <li>Blend well to avoid harsh lines</li>
            <li>Build intensity gradually - start light and add more if needed</li>
          </ol>
          
          <h3>Best Blush Shades for 2025:</h3>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li>Warm peach and coral tones</li>
            <li>Soft pink and rose shades</li>
            <li>Terracotta and burnt orange</li>
            <li>Berry and wine tones for deeper skin</li>
            <li>Apricot and melon shades</li>
          </ul>
          
          <h2>7. Statement Lips</h2>
          <p>Bold, vibrant lip colors are making a major comeback in 2025. Don't be afraid to go bright with reds, pinks, oranges, and even unconventional shades.</p>
          
          <h3>Trending Lip Colors:</h3>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Classic Red:</strong> Timeless and always in style - choose blue-based or orange-based based on your undertone</li>
            <li><strong>Vibrant Pink:</strong> Hot pink, fuchsia, and magenta shades</li>
            <li><strong>Bold Orange:</strong> Coral, tangerine, and bright orange</li>
            <li><strong>Deep Berry:</strong> Wine, burgundy, and deep plum shades</li>
            <li><strong>Unconventional Colors:</strong> Purple, blue, and even black for the daring</li>
          </ul>
          
          <h3>How to Perfect Statement Lips:</h3>
          <ol style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Prep:</strong> Exfoliate lips and apply lip balm, then blot excess</li>
            <li><strong>Line:</strong> Use a lip liner that matches or is slightly darker than your lipstick</li>
            <li><strong>Fill:</strong> Apply lipstick with a brush for precision, or directly from the bullet</li>
            <li><strong>Blot:</strong> Blot with tissue, then reapply for longer wear</li>
            <li><strong>Clean Edges:</strong> Use concealer on a small brush to clean up edges</li>
            <li><strong>Set:</strong> For extra longevity, dust with translucent powder through a tissue</li>
          </ol>
          
          <h3>Lip Finishes for 2025:</h3>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Matte:</strong> Long-lasting, bold, modern</li>
            <li><strong>Satin:</strong> Comfortable wear with a slight sheen</li>
            <li><strong>Glossy:</strong> High-shine, plumping effect</li>
            <li><strong>Metallic:</strong> Shimmery, eye-catching finish</li>
            <li><strong>Stained:</strong> Natural, long-wearing color</li>
          </ul>
          
          <h2>8. Additional 2025 Trends</h2>
          
          <h3>Freckle Enhancement</h3>
          <p>Natural or faux freckles are trending - use a brow pencil or freckle pen to create natural-looking freckles across the nose and cheeks.</p>
          
          <h3>Colored Mascara</h3>
          <p>Blue, purple, and burgundy mascaras add a pop of color without being too bold. Perfect for those who want to experiment subtly.</p>
          
          <h3>Negative Space Eyeshadow</h3>
          <p>Leaving parts of the eyelid bare creates interesting, modern looks. Think cut creases and geometric shapes with intentional gaps.</p>
          
          <h3>Lip Gloss Revival</h3>
          <p>High-shine, plumping lip glosses are back in a big way. Layer over lipstick or wear alone for a glossy, youthful look.</p>
          
          <h2>How to Incorporate Trends</h2>
          <ul style="line-height: 1.8; margin-left: 20px;">
            <li><strong>Start Small:</strong> Try one trend at a time before combining multiple</li>
            <li><strong>Adapt to Your Style:</strong> Modify trends to suit your personal aesthetic</li>
            <li><strong>Day vs. Night:</strong> Some trends work better for evening - adjust intensity accordingly</li>
            <li><strong>Consider Your Features:</strong> Choose trends that enhance your natural features</li>
            <li><strong>Have Fun:</strong> Trends are meant to be experimented with - don't be afraid to try new things</li>
          </ul>
          
          <h2>Final Thoughts</h2>
          <p style="margin-top: 20px; font-style: italic; color: #666;">2025's makeup trends celebrate both natural beauty and bold creativity. Whether you prefer the glass skin glow or the drama of graphic liner, there's a trend for everyone. Remember, the best trend is one that makes you feel confident and beautiful. Don't be afraid to mix and match, adapt trends to your personal style, and most importantly, have fun expressing yourself through makeup!</p>
        `,
        image: "images/model eye pic.jpeg",
        date: new Date(Date.now() - 172800000) // 2 days ago
      }
    ];

    const result = await blogCollection.insertMany(samplePosts);
    console.log(`✅ Successfully seeded ${result.insertedCount} blog posts!`);
    
  } catch (error) {
    console.error("❌ Error seeding blog posts:", error);
  } finally {
    await client.close();
  }
}

seedBlogPosts();

