/* ==========================================================================
   ACES INTELLIGENCE | AGENTS — Interactive Studio Guided Workflow Runtime
   ========================================================================== */

(function () {
  'use strict';

  const byId = (id) => document.getElementById(id);
  const directory = byId('directory');
  const messages = byId('messages');
  const choices = byId('choices');
  const picker = byId('picker');
  const conversation = byId('conversation');
  const recordBox = byId('sampleRecordBox');
  const checkBanner = byId('workflowCheckBanner');
  const wfList = byId('agentWorkflowList');

  // Mobile nav toggle matching landing page
  const navToggle = byId('navToggle');
  const siteNav = byId('siteNav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
  }

  let current;
  let key;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function button(text, className, action) {
    const node = element('button', text, className);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  }

  function face(id) {
    const img = element('img');
    img.src = 'studio/portraits/' + id + '-face.webp';
    img.alt = '';
    img.width = 38;
    img.height = 38;
    return img;
  }

  function setGuideStep(stepNum) {
    // stepNum: 1 (pick scenario) | 2 (choose outcome) | 3 (completed)
    const s1 = byId('guideStep1');
    const s2 = byId('guideStep2');
    const s3 = byId('guideStep3');
    if (s1) s1.className = 'studio-step is-done';
    if (s2) s2.className = 'studio-step ' + (stepNum === 1 ? 'is-active' : 'is-done');
    if (s3) s3.className = 'studio-step ' + (stepNum === 2 ? 'is-active' : stepNum === 3 ? 'is-done' : '');

    if (wfList) {
      Array.from(wfList.children).forEach((li, idx) => {
        li.className = 'wf-item';
        if (stepNum === 2 && idx === 0) li.classList.add('is-done');
        if (stepNum === 2 && idx === 1) li.classList.add('is-active');
        if (stepNum === 3) li.classList.add('is-done');
      });
    }
  }

  // Build 6-agent selector directory
  for (const [id, agent] of Object.entries(agents)) {
    const link = element('a', '', 'agent');
    link.href = '#' + id;
    const label = element('span');
    label.append(element('b', agent.name), element('small', agent.field));
    link.append(face(id), label);
    directory.append(link);
  }

  function message(kind, text) {
    const block = element('div', '', 'message ' + kind);
    const author = element('div', '', 'speaker');
    if (kind !== 'visitor') author.append(face(key));
    author.append(kind === 'visitor' ? 'You' : current.name);
    block.append(author, element('p', text));
    messages.append(block);
  }

  function renderSampleRecord(record, doneState) {
    if (!recordBox || !record) return;
    recordBox.innerHTML = '';
    const card = element('div', '', 'record-card' + (doneState ? ' is-done' : ''));
    const head = element('div', '', 'record-card__head');
    head.append(
      element('span', record.title, 'record-card__title'),
      element('span', doneState ? doneState.status : record.pendingStatus, 'record-card__status')
    );
    card.append(head);

    const rows = element('div', '', 'record-card__rows');
    record.rows.forEach(([k, v]) => {
      const row = element('div', '', 'record-card__row');
      row.append(element('span', k), element('strong', v));
      rows.append(row);
    });
    card.append(rows);

    if (doneState && doneState.detail) {
      card.append(element('p', doneState.detail, 'record-card__note'));
    }
    recordBox.append(card);
  }

  function showPicker(focus) {
    messages.replaceChildren();
    choices.replaceChildren();
    if (recordBox) recordBox.replaceChildren();
    conversation.hidden = true;
    picker.hidden = false;
    setGuideStep(1);
    if (focus && byId('scenarios').firstElementChild) {
      byId('scenarios').firstElementChild.focus();
    }
  }

  function start(scene) {
    picker.hidden = true;
    conversation.hidden = false;
    byId('scene-title').textContent = scene.title;
    if (checkBanner) {
      checkBanner.textContent = 'Workflow Step 2 · ' + scene.checkStep;
    }

    messages.replaceChildren();
    message('visitor', scene.prompt);
    message('reply', scene.answer);
    renderSampleRecord(scene.sampleRecord, null);
    setGuideStep(2);

    choices.replaceChildren();
    for (const [choice, outcome, doneRecord] of scene.options) {
      choices.append(button(choice, 'choice', () => {
        message('visitor', choice);
        message('result', outcome);
        renderSampleRecord(scene.sampleRecord, doneRecord);
        setGuideStep(3);

        const again = button('Try another scenario', 'again', () => showPicker(true));
        const deploy = element('a', 'Deploy ' + current.role, 'btn btn--primary btn--sm');
        deploy.href = 'index.html?agent=' + encodeURIComponent(current.role) + '#contact';
        choices.replaceChildren(again, deploy);
        again.focus();
      }));
    }
    if (choices.firstElementChild) choices.firstElementChild.focus();
  }

  function selectProfile() {
    const id = location.hash.slice(1).toLowerCase();
    key = Object.hasOwn(agents, id) ? id : 'mika';
    current = agents[key];

    for (const link of directory.children) {
      if (link.hash === '#' + key) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }

    document.title = current.name + ' · ' + current.role + ' | ACES INTELLIGENCE | AGENTS';

    const portrait = byId('portrait');
    if (portrait) {
      portrait.src = 'studio/portraits/' + key + '.webp';
      portrait.alt = current.name + ', ' + current.role;
    }

    const mobFace = byId('mobileFace');
    if (mobFace) {
      mobFace.src = 'studio/portraits/' + key + '-face.webp';
      mobFace.alt = current.name + ', ' + current.role;
    }
    if (byId('mobileName')) byId('mobileName').textContent = current.name;
    if (byId('mobileRole')) byId('mobileRole').textContent = current.role + ' · ' + current.audience;

    if (byId('agentRoleLabel')) byId('agentRoleLabel').textContent = current.name + ' · ' + current.role;
    if (byId('agentAudienceLabel')) byId('agentAudienceLabel').textContent = 'Built for: ' + current.audience;

    if (wfList) {
      wfList.replaceChildren(
        ...current.workflowSteps.map((stepText, idx) => {
          const li = element('li', '', 'wf-item');
          li.append(element('span', String(idx + 1), 'wf-item__dot'), element('span', stepText));
          return li;
        })
      );
    }

    const fullDemoBtn = byId('fullDemoLink');
    if (fullDemoBtn) {
      fullDemoBtn.href = current.page;
      fullDemoBtn.textContent = 'Open Full ' + current.role + ' Demo';
    }

    const deployBtn = byId('deployAgentLink');
    if (deployBtn) {
      deployBtn.href = 'index.html?agent=' + encodeURIComponent(current.role) + '#contact';
      deployBtn.textContent = 'Request ' + current.role;
    }

    byId('headline').textContent = current.headline;
    byId('intro').textContent = current.intro;

    // Build clear scenario cards showing prompt preview + Run workflow button
    byId('scenarios').replaceChildren(
      ...current.scenarios.map((sceneObj, idx) => {
        const cardBtn = element('button', '', 'scenario');
        cardBtn.type = 'button';
        const copy = element('span');
        copy.append(
          element('span', (idx + 1) + '. ' + sceneObj.title, 'scenario__title'),
          element('span', '“' + sceneObj.prompt + '”', 'scenario__prompt')
        );
        const pill = element('span', 'Run workflow', 'scenario__pill');
        cardBtn.append(copy, pill);
        cardBtn.addEventListener('click', () => start(sceneObj));
        return cardBtn;
      })
    );

    showPicker(false);
  }

  byId('reset').addEventListener('click', () => showPicker(true));
  window.addEventListener('hashchange', selectProfile);
  selectProfile();
})();
