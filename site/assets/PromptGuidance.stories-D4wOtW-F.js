import{j as e,r as O}from"./iframe-CNrmOxUU.js";import{B as T}from"./button-DCLvV-6D.js";import{P as x}from"./PromptGuidePopUp-o9vfg4ad.js";import{R as f,I as b,F as w}from"./RegulatoryPlaybook-rc_uFCvr.js";import"./preload-helper-PPVm8Dsz.js";import"./Indicator-Dxr9oOG7.js";import"./loader-circle-CY8Ux3nL.js";import"./composed-typography-C4xms17p.js";import"./Text-Bt0O-SZf.js";import"./SecondaryNavigation-1U0P1WwG.js";import"./dropdown-menu-BY4BlVki.js";import"./menu-CpdC5Mol.js";import"./Separator-CZGwFj8V.js";import"./stringifyLocale-BMPUsiav.js";import"./input-D0WTQGcE.js";import"./chevron-right-DuVoHRiK.js";import"./circle-Dsy9hFyy.js";import"./ExpandableTextTrigger-IVqlqC8M.js";import"./ellipsis-Cri1xCXB.js";import"./plus-Cnzk0n2E.js";import"./panel-left-close-BctZqs7U.js";import"./collapsible-DLvPSKvr.js";import"./useCollapsiblePanel-BLgqIzxM.js";import"./search-field-Bjw0_0dO.js";import"./index.module-C6D1NF8y.js";import"./checkbox-CNPoe955.js";import"./minus-BtIINb55.js";import"./dialog-C48ISP_I.js";import"./overlay-dialog-D9Z2ASxw.js";import"./use-mobile-aXhyYgQ4.js";import"./separator-CY0axqhH.js";import"./sheet-BArGBHME.js";import"./skeleton-15SZqd6J.js";import"./panel-left-2p3cSX3C.js";import"./resizable-C2FjG4-0.js";import"./grip-vertical-D7TV5BqO.js";import"./panel-left-open-CCbxDrmm.js";import"./link-CcKA_GFb.js";import"./GradientButton-Dr4sV-gr.js";import"./input-field-Ct4eZ6XH.js";import"./number-field-BtRmBZca.js";import"./GradientIcon-Bd4RCQNU.js";import"./InfoAlert-DPaujrwQ.js";import"./circle-x-DNh5hHjW.js";import"./circle-check-big-Cd75i8SZ.js";import"./triangle-alert-BsCxWRH8.js";import"./info-Cw9MLkPO.js";import"./EmptyState-CXc83DXZ.js";import"./StatusIndicator-B6I8dl5U.js";import"./proxy-ai-Bne865XO.js";import"./QuickActionCard-CFI3h1VG.js";import"./badge-Dkeo1nUP.js";import"./AIComposer-CJWfXKJT.js";import"./message-square-CGWV-t_5.js";import"./layers-D5Dsx4Z9.js";import"./prompt-input-EH8GeS26.js";import"./textarea-2pjUj096.js";import"./file-upload-Boy8PUO4.js";import"./arrow-up-right-Dph3hrwZ.js";import"./sparkles-Cgr13CWu.js";import"./square-D64j-InR.js";import"./arrow-up-BGNlj2YI.js";import"./book-open-Dw13hY0n.js";import"./book-Dckz-iXF.js";import"./sparkle-Cmqdf_1_.js";import"./composed-trigger-C3gup9W9.js";import"./accordion-CALr-DYO.js";import"./accordion-_PUOocUf.js";import"./form-DHTfbgdo.js";import"./label-C0H0vs4m.js";import"./sonner-BgJm3PSQ.js";import"./icons-B5OClY-M.js";const{expect:s,userEvent:i,within:h}=__STORYBOOK_MODULE_TEST__;function v({guide:o,initialOpen:t=!1}){const[a,n]=O.useState(t);return e.jsxs("div",{className:"pf-story-ai-assistant-prompt-guidance-frame",children:[e.jsx(T,{onClick:()=>n(!0),children:"Open guidance"}),e.jsx("output",{className:"pf-story-ai-assistant-prompt-guidance-trigger-offset","aria-label":"Guidance state",children:a?"Open":"Closed"}),o==="prompt"&&e.jsx(x,{open:a,onOpenChange:n}),o==="formulation"&&e.jsx(w,{open:a,onOpenChange:n}),o==="ideas"&&e.jsx(b,{open:a,onOpenChange:n}),o==="regulatory"&&e.jsx(f,{open:a,onOpenChange:n})]})}const Le={title:"Patterns/ProxyAI/Prompt guidance",id:"patterns-ai-prompt-guidance",component:v,subcomponents:{PromptGuidePopUp:x,FormulationPlaybook:w,IdeasPlaybook:b,RegulatoryPlaybook:f},tags:["autodocs"],args:{guide:"prompt"},argTypes:{guide:{control:"inline-radio",options:["prompt","formulation","ideas","regulatory"]}},parameters:{layout:"fullscreen",docs:{description:{component:["The existing prompt guide and three playbooks render their actual translated content and shared ModalPanel. Choose the guide, then open it. These are contextual help surfaces for composing a request; no prompt is submitted and no assistant service is called.",`### API and composition
Each source accepts controlled open and onOpenChange. The host owns visibility and placement. The surrounding relative frame only supplies the same positioning context these absolute panels expect in the chat. Prompt guidance is a static role/task/context/reasoning/output/conditions reference; the playbooks use their real accordions, with Formulation initially opening Start here. Their different authored content is retained, not rewritten as story data.`,`### Interaction boundaries
The footer Close action calls onOpenChange(false); playbooks also close from their outer backdrop while the panel stops click propagation. ModalPanel now uses the shared Base UI dialog semantics for focus trapping, Escape and restoration, while retaining the existing panel position and backdrop ownership. Its icon close is named. The named footer Close action is exercised below. Formulation's copy-prompt actions depend on browser clipboard permission and are not exercised here.`].join(`

`)}}}},y=async({canvasElement:o})=>{const t=h(o);await i.click(t.getByRole("button",{name:"Open guidance"})),await s(t.getByLabelText("Guidance state")).toHaveTextContent("Open"),await i.click(t.getAllByRole("button",{name:"Close"}).slice(-1)[0]),await s(t.getByLabelText("Guidance state")).toHaveTextContent("Closed")},p={args:{initialOpen:!0},parameters:{docs:{story:{inline:!1,height:800},description:{story:"The actual surface is open on initial render; no playback is required to see the component. Use the separate interaction examples to exercise opening and dismissal."}}},play:async()=>{await s(await h(document.body).findByRole("dialog")).toBeVisible()}},c={play:y},l={args:{guide:"formulation"},play:y},m={args:{guide:"ideas"},play:async({canvasElement:o})=>{const t=h(o);await i.click(t.getByRole("button",{name:"Open guidance"}));const a=t.getByRole("button",{name:"Ideas Assistant"});await i.click(a),await s(a).toHaveAttribute("aria-expanded","true"),await s(t.getByText("Try asking:")).toBeVisible(),await i.click(t.getAllByRole("button",{name:"Close"}).slice(-1)[0])}},d={args:{guide:"regulatory"},play:y},u={render:o=>e.jsxs("div",{children:[e.jsxs("ol",{children:[e.jsx("li",{children:"The host trigger owns controlled visibility."}),e.jsx("li",{children:"ModalPanel supplies the dialog title, named icon close, focus containment and Escape restoration."}),e.jsx("li",{children:"The authored guidance content retains its original accordions and copy-prompt actions."}),e.jsx("li",{children:"The footer provides a persistent Close action."})]}),e.jsx(v,{...o})]})},r={args:{initialOpen:!0}},g={args:{initialOpen:!0,guide:"formulation"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    initialOpen: true
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        height: 800
      },
      description: {
        story: "The actual surface is open on initial render; no playback is required to see the component. Use the separate interaction examples to exercise opening and dismissal."
      }
    }
  },
  play: async () => {
    await expect(await within(document.body).findByRole("dialog")).toBeVisible();
  }
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: openAndClose
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    guide: "formulation"
  },
  play: openAndClose
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    guide: "ideas"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Open guidance"
    }));
    const accordion = canvas.getByRole("button", {
      name: "Ideas Assistant"
    });
    await userEvent.click(accordion);
    await expect(accordion).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByText("Try asking:")).toBeVisible();
    await userEvent.click(canvas.getAllByRole("button", {
      name: "Close"
    }).slice(-1)[0]);
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    guide: "regulatory"
  },
  play: openAndClose
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => <div>
      <ol>
        <li>The host trigger owns controlled visibility.</li>
        <li>
          ModalPanel supplies the dialog title, named icon close, focus
          containment and Escape restoration.
        </li>
        <li>
          The authored guidance content retains its original accordions and
          copy-prompt actions.
        </li>
        <li>The footer provides a persistent Close action.</li>
      </ol>
      <PromptGuidanceExample {...args} />
    </div>
}`,...u.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    initialOpen: true
  }
}`,...r.parameters?.docs?.source},description:{story:"Anatomy renders the actual controlled panel, without a synthetic screenshot or authored play.",...r.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    initialOpen: true,
    guide: "formulation"
  }
}`,...g.parameters?.docs?.source}}};const Ne=["Playground","OpenAndClose","Formulation","Ideas","Regulatory","Anatomy","AnatomyOpen","AnatomyFormulation"];export{u as Anatomy,g as AnatomyFormulation,r as AnatomyOpen,l as Formulation,m as Ideas,c as OpenAndClose,p as Playground,d as Regulatory,Ne as __namedExportsOrder,Le as default};
