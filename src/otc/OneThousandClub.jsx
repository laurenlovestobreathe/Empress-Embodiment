import React, { useEffect, useState } from 'react';
import './theme.css';
import { loadProfile, saveProfile, loadLog, saveLog } from './storage';
import { IDENTITY_METRICS } from './data';
import Onboarding from './Onboarding';
import Today from './Today';
import Journey from './Journey';
import Events from './Events';
import Swap from './Swap';
import Journal from './Journal';
import VoiceCapture from './VoiceCapture';

const TABS = [
  { id: 'today', label: 'Today' },
  { id: 'journey', label: 'Journey' },
  { id: 'events', label: 'Events' },
  { id: 'swap', label: 'Skill Swap' },
  { id: 'journal', label: 'Audio Journal' },
  { id: 'voice', label: 'Voice' },
];

export default function OneThousandClub() {
  const [profile, setProfile] = useState(loadProfile);
  const [log, setLog] = useState(loadLog);
  const [tab, setTab] = useState('today');

  useEffect(() => {
    if (profile) saveProfile(profile);
  }, [profile]);
  useEffect(() => {
    saveLog(log);
  }, [log]);

  const addEntry = (entry) => setLog((l) => [...l, entry]);

  const metric = profile && IDENTITY_METRICS.find((m) => m.id === profile.metricId);

  return (
    <div className="otc">
      <div className="otc-frame">
        <header className="otc-top">
          <div className="otc-mark">
            <span className="num">1000</span>
            <h1>
              One Thousand <em>Club</em>
            </h1>
          </div>
          <span className="otc-ethos">
            Give what you have · gather to be seen &amp; heard
          </span>
        </header>

        {!profile ? (
          <Onboarding onComplete={setProfile} />
        ) : (
          <>
            <nav className="otc-nav" aria-label="Sections">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  className={tab === t.id ? 'on' : ''}
                  onClick={() => setTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </nav>

            {tab === 'today' && (
              <Today profile={profile} log={log} onAddEntry={addEntry} />
            )}
            {tab === 'journey' && <Journey profile={profile} log={log} />}
            {tab === 'events' && <Events profile={profile} />}
            {tab === 'swap' && (
              <Swap profile={profile} onUpdateProfile={setProfile} />
            )}
            {tab === 'journal' && <Journal profile={profile} />}
            {tab === 'voice' && (
              <div className="card stagger" style={{ maxWidth: 720, margin: '0 auto' }}>
                <p className="kicker">Voice biometrics · resonance signature</p>
                <h2 className="display">
                  {profile.name}, becoming <em>{metric?.label}.</em>
                </h2>
                {profile.vision && (
                  <p className="dim" style={{ fontStyle: 'italic' }}>
                    “{profile.vision}”
                  </p>
                )}
                <VoiceCapture
                  voice={profile.voice}
                  onCaptured={(voice) => setProfile((p) => ({ ...p, voice }))}
                />
              </div>
            )}

            <p className="footer-ethos">
              We are a collective that creates belonging and measures its
              biometrics as a core pillar of longevity.
              <br />
              Find the keys to freedom through alignment &amp; resonance in the
              community.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
