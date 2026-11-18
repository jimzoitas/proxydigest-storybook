import{j as e,r as O}from"./iframe-DtSphGVc.js";import{B as T}from"./button-fZ8R-AvC.js";import{P as x}from"./PromptGuidePopUp-DhZUqlgS.js";import{R as f,I as b,F as w}from"./RegulatoryPlaybook-BN8gKx4f.js";import"./preload-helper-PPVm8Dsz.js";import"./Indicator-Bp04mC6S.js";import"./loader-circle-CKvt71yS.js";import"./composed-typography-C2xltl5H.js";import"./Text-DDBllPkk.js";import"./SecondaryNavigation-CWHSmUYy.js";import"./dropdown-menu-A5VXVQeg.js";import"./menu-DdGXGi9E.js";import"./Separator-zO4vqkbE.js";import"./stringifyLocale-BMPUsiav.js";import"./input-DyU61ZsC.js";import"./chevron-right-BQGQi5Mt.js";import"./circle-Vcizducv.js";import"./ExpandableTextTrigger-LpqP7O3o.js";import"./ellipsis-DnkWcaIX.js";import"./plus-B8P7xvWe.js";import"./panel-left-close-DPVB5O0o.js";import"./collapsible-BSLT47gP.js";import"./useCollapsiblePanel-DXBRTza6.js";import"./search-field-DZVst60G.js";import"./index.module-DhLSCc3a.js";import"./checkbox-DKGlpd5l.js";import"./minus-BGao5gPV.js";import"./dialog-BC8ikXUj.js";import"./overlay-dialog-C1iZUqKV.js";import"./use-mobile-1tRm5BE4.js";import"./separator-BwdFwkiw.js";import"./sheet-XDjP6Zxs.js";import"./skeleton-DVv_kbQS.js";import"./panel-left-C0w_LBUY.js";import"./resizable-dSlb91lb.js";import"./grip-vertical-RluI_O8_.js";import"./panel-left-open-CAu8nQiH.js";import"./link-BNbULD7h.js";import"./GradientButton-Bv51HFrV.js";import"./input-field-C3aWemRa.js";import"./number-field-BFJNFOZT.js";import"./GradientIcon-t3oMB4M_.js";import"./InfoAlert-DiU8Jp_-.js";import"./circle-x-vWSCmQWG.js";import"./circle-check-big-B8uilyJ9.js";import"./triangle-alert-ChMz1PIz.js";import"./info-CL2aBsV6.js";import"./EmptyState-DXhSJuUw.js";import"./StatusIndicator-Bo3bKUpn.js";import"./proxy-ai-A1bWLe4u.js";import"./QuickActionCard-B0wSpKEK.js";import"./badge-DMHfI2ir.js";import"./AIComposer-C4vLsv_b.js";import"./message-square-Ch9vIuZD.js";import"./layers-DWDYP9TM.js";import"./prompt-input-Ppo2LqLj.js";import"./textarea-BpsJnVJj.js";import"./file-upload-DLZInfkA.js";import"./arrow-up-right-6z7sDYWT.js";import"./sparkles-CQT1l3Kh.js";import"./square-BJ5BMcfW.js";import"./arrow-up-4Y74wRAZ.js";import"./book-open-CX5GgdvW.js";import"./book-DZpU9TdD.js";import"./sparkle-DA6Dl1Aj.js";import"./composed-trigger-lKXq28gE.js";import"./accordion-DVah6sD4.js";import"./accordion-DNPPG7Rv.js";import"./form-BXcWTsLo.js";import"./label-DGVYlsMJ.js";import"./sonner-BaXt-Js5.js";import"./icons-C4M-HG_7.js";const{expect:s,userEvent:i,within:h}=__STORYBOOK_MODULE_TEST__;function v({guide:o,initialOpen:t=!1}){const[a,n]=O.useState(t);return e.jsxs("div",{className:"pf-story-ai-assistant-prompt-guidance-frame",children:[e.jsx(T,{onClick:()=>n(!0),children:"Open guidance"}),e.jsx("output",{className:"pf-story-ai-assistant-prompt-guidance-trigger-offset","aria-label":"Guidance state",children:a?"Open":"Closed"}),o==="prompt"&&e.jsx(x,{open:a,onOpenChange:n}),o==="formulation"&&e.jsx(w,{open:a,onOpenChange:n}),o==="ideas"&&e.jsx(b,{open:a,onOpenChange:n}),o==="regulatory"&&e.jsx(f,{open:a,onOpenChange:n})]})}const Le={title:"Patterns/ProxyAI/Prompt guidance",id:"patterns-ai-prompt-guidance",component:v,subcomponents:{PromptGuidePopUp:x,FormulationPlaybook:w,IdeasPlaybook:b,RegulatoryPlaybook:f},tags:["autodocs"],args:{guide:"prompt"},argTypes:{guide:{control:"inline-radio",options:["prompt","formulation","ideas","regulatory"]}},parameters:{layout:"fullscreen",docs:{description:{component:["The existing prompt guide and three playbooks render their actual translated content and shared ModalPanel. Choose the guide, then open it. These are contextual help surfaces for composing a request; no prompt is submitted and no assistant service is called.",`### API and composition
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
