const topics = [
  { id: 'check-in', icon: '🔑', title: 'Check-in', text: 'Address, parking and key box.' },
  { id: 'wifi', icon: '📶', title: 'Wi-Fi', text: 'Network, password and quick fixes.' },
  { id: 'water', icon: '💧', title: 'Water', text: 'How to turn water on and bathroom drain tip.' },
  { id: 'fireplace', icon: '🔥', title: 'Fireplace', text: 'Open the chimney before lighting a fire.' },
  { id: 'sauna', icon: '🧖', title: 'Sauna', text: 'How to heat and air out the sauna.' },
  { id: 'kitchen', icon: '🍳', title: 'Kitchen', text: 'Appliances, dishwasher and tidy-up.' },
  { id: 'laundry', icon: '🧺', title: 'Laundry', text: 'Washing machine and drying cabinet.' },
  { id: 'groceries', icon: '🛒', title: 'Groceries', text: 'Nearest stores and services.' },
  { id: 'things', icon: '🥾', title: 'Things to do', text: 'Ruka Village, ski resort and nature.' },
  { id: 'rules', icon: '🏡', title: 'House rules', text: 'A few simple rules for a comfortable stay.' },
  { id: 'checkout', icon: '✅', title: 'Check-out', text: 'Checklist before leaving.' },
  { id: 'emergency', icon: '☎️', title: 'Emergency', text: 'Contact numbers and urgent help.' },
];

export default function Home() {
  return (
    <main className="page" id="top">
      <section className="hero">
        <div className="hero-image">
          <div className="hero-content">
            <div className="kicker">Digital guest guide</div>
            <h1>Villa Kajo</h1>
            <p className="subtitle">A peaceful stay in Ruka. Everything you need for a comfortable visit in one simple guide.</p>
          </div>
        </div>
      </section>

      <div className="quick">
        <a href="#wifi"><span className="icon">📶</span><div><div className="title">Wi-Fi password</div><div className="small">Find network details</div></div></a>
        <a href="#water"><span className="icon">💧</span><div><div className="title">Turn on water</div><div className="small">Button under sauna bench</div></div></a>
        <a href="#fireplace"><span className="icon">🔥</span><div><div className="title">Fireplace</div><div className="small">Open chimney first</div></div></a>
        <a href="#checkout"><span className="icon">✅</span><div><div className="title">Check-out</div><div className="small">Before 11:00 AM</div></div></a>
      </div>

      <div className="section-title"><h2>Choose a topic</h2><span className="small">Tap a card</span></div>
      <section className="topics">
        {topics.map((t) => (
          <a className="topic-card" href={`#${t.id}`} key={t.id}>
            <span className="icon">{t.icon}</span>
            <div><div className="title">{t.title}</div><div className="small">{t.text}</div></div>
          </a>
        ))}
      </section>

      <GuideContent />
      <a className="backtop" href="#top">↑ Top</a>
    </main>
  );
}

function GuideContent() {
  return (
    <>
      <section className="content-card" id="welcome">
        <h3>Welcome</h3>
        <p>Welcome to Villa Kajo. We are glad you chose to stay with us and hope you have a wonderful time in Ruka. This guide contains the most important practical information for your stay.</p>
        <div className="note">If you have any questions, please contact Denice through Airbnb.</div>
      </section>

      <section className="content-card" id="check-in">
        <h3>🔑 Check-in</h3>
        <div className="two">
          <div className="info-pill"><strong>Address</strong>Kantojoentie 5, Cabin 2<br />93830 Rukatunturi</div>
          <div className="info-pill"><strong>Check-in</strong>From 3:00 PM onwards</div>
        </div>
        <ul className="checklist">
          <li>Parking is available in front of the cabin.</li>
          <li>The key safe is located next to the front door.</li>
          <li>The key safe code will be sent through Airbnb before your arrival.</li>
          <li>Tip: When you head out for the day, leave the key in the key box so you do not lose it during your activities.</li>
        </ul>
      </section>

      <section className="content-card" id="wifi">
        <h3>📶 Wi-Fi</h3>
        <div className="two">
          <div className="info-pill"><strong>Network</strong>Elisa_Mobi_DqMS</div>
          <div className="info-pill"><strong>Password</strong>7L94HHF765N91</div>
        </div>
        <p>The router is located behind the television. The password is also printed on the router itself.</p>
        <ul className="checklist">
          <li>Check that all cables are properly connected.</li>
          <li>Restart the router: turn it off, wait a few seconds, then turn it back on.</li>
          <li>If you still have issues, please message Denice on Airbnb.</li>
        </ul>
      </section>

      <section className="content-card" id="water">
        <h3>💧 Water</h3>
        <p>If the water is turned off when you arrive, press the black button located under the left sauna bench.</p>
        <div className="image-box"><img src="/images/water-button.jpeg" alt="Water button under the sauna bench" /></div>
        <div className="note">The tap water is safe to drink directly from the tap.</div>
        <p>If you notice a smell in the bathroom, it usually comes from the floor drain in the middle of the bathroom floor. This can happen if the cabin has been unoccupied and the drain has dried out.</p>
        <ul className="checklist"><li>Pour some water into the floor drain and the smell should disappear shortly.</li></ul>
      </section>

      <section className="content-card" id="fireplace">
        <h3>🔥 Fireplace</h3>
        <div className="warning note"><strong>Very important:</strong> Open the chimney before lighting a fire.</div>
        <div className="image-box"><img src="/images/fireplace.jpg" alt="Fireplace chimney lever instructions" /></div>
        <ul className="checklist">
          <li>Pull the lever out = chimney open. Do this before lighting a fire.</li>
          <li>Push the lever in = chimney closed.</li>
          <li>Do not close the chimney until the fire has completely gone out.</li>
          <li>Closing it too early can cause smoke or dangerous gases to stay inside.</li>
        </ul>
      </section>

      <section className="content-card" id="sauna">
        <h3>🧖 Sauna</h3>
        <ul className="checklist">
          <li>Turn on the sauna using the control panel on the sauna stove.</li>
          <li>70–90 °C is usually the best temperature.</li>
          <li>Preheat for about 30 minutes.</li>
          <li>After use, switch off the heater and leave the sauna door slightly open to air out.</li>
        </ul>
      </section>

      <section className="content-card" id="kitchen">
        <h3>🍳 Kitchen</h3>
        <p>You are welcome to use what you find in the kitchen. Please put everything back as it was and be careful with the tableware.</p>
        <ul className="checklist">
          <li>Manuals for the oven, microwave and dishwasher are in the drawer underneath the oven.</li>
          <li>When using the dishwasher, remember to turn on the water with the small knob on the faucet.</li>
          <li>Before check-out, empty the fridge and freezer from all food you bought.</li>
          <li>Please keep the kitchen tidy and clean.</li>
        </ul>
      </section>

      <section className="content-card" id="laundry">
        <h3>🧺 Laundry & drying</h3>
        <ul className="checklist">
          <li>There is a washing machine in the bathroom.</li>
          <li>Turn on the water before using the washing machine. The knob is above the machine.</li>
          <li>Turn the water off again after use.</li>
          <li>Please leave the washing machine door open after use so it can dry properly.</li>
          <li>There is also a drying cabinet and drying rack for your use.</li>
        </ul>
      </section>

      <section className="content-card" id="groceries">
        <h3>🛒 Groceries</h3>
        <div className="two">
          <div className="info-pill"><strong>Closest grocery store</strong>Sale Ruka<br />About 8 minutes by car</div>
          <div className="info-pill"><strong>Hypermarkets</strong>Citymarket, Prisma and Lidl in Kuusamo<br />About 30 minutes by car</div>
        </div>
      </section>

      <section className="content-card" id="things">
        <h3>🥾 Things to do nearby</h3>
        <ul className="checklist">
          <li>Ruka ski resort and village area are about 10 minutes away by car.</li>
          <li>For activities, restaurants and seasonal information, visit ruka.fi in English.</li>
          <li>Kuusamo Airport is about 25 minutes away by car.</li>
          <li>A car is the most convenient option for a longer stay, but an e-bike can also be helpful in summer.</li>
        </ul>
      </section>

      <section className="content-card" id="rules">
        <h3>🏡 House rules</h3>
        <ul className="checklist">
          <li>No smoking inside.</li>
          <li>No pets.</li>
          <li>No shoes or ski boots inside.</li>
          <li>Please respect our personal belongings and do not use our ski gear.</li>
          <li>Please respect the neighbours and avoid disruptive behaviour.</li>
          <li>Please inform us if something breaks or is not working.</li>
          <li>Please lock all doors and windows when leaving the cabin.</li>
        </ul>
      </section>

      <section className="content-card" id="checkout">
        <h3>✅ Check-out</h3>
        <div className="info-pill"><strong>Check-out time</strong>11:00 AM</div>
        <ul className="checklist">
          <li>Empty the fridge and freezer.</li>
          <li>Take out all rubbish to the trash bin outside, in the storage between the two cabins.</li>
          <li>Close all doors and windows.</li>
          <li>Return the keys to the key box and scramble the code.</li>
          <li>Leave wet towels to dry in the bathroom.</li>
          <li>Make sure the space is clean and tidy.</li>
          <li>Check that you have packed all your belongings.</li>
          <li>After the fireplace has completely gone out, close the chimney by pushing the lever in.</li>
          <li>Please let us know which beds were used during your stay.</li>
        </ul>
      </section>

      <section className="content-card" id="emergency">
        <h3>☎️ Contact & emergency</h3>
        <div className="two">
          <div className="info-pill"><strong>Emergency</strong>Call 112 for immediate emergencies.</div>
          <div className="info-pill"><strong>Host</strong>Denice<br />Please contact through Airbnb when possible.</div>
        </div>
        <p>Ruka Doctor Service is located at Shopping Centre Kumpare, Rukatunturintie 9.</p>
      </section>

      <p className="footer">Thank you for staying at Villa Kajo. We hope you have a beautiful stay in Ruka.</p>
    </>
  );
}
