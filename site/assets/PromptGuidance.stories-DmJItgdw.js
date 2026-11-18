import{j as e,r as O}from"./iframe-BPqeFqF_.js";import{B as T}from"./button-CY8j4oTw.js";import{P as x}from"./PromptGuidePopUp-qPCK_MRH.js";import{R as f,I as b,F as w}from"./RegulatoryPlaybook-CXkpL-0s.js";import"./preload-helper-PPVm8Dsz.js";import"./Indicator-D-WhyHdK.js";import"./loader-circle-Di0UvZN9.js";import"./composed-typography-BVYc5ruV.js";import"./Text-CJ4xWETn.js";import"./SecondaryNavigation-CPEwRgBb.js";import"./dropdown-menu-dGPn6CNe.js";import"./menu-BoQpY8ab.js";import"./Separator-C-DTjUAn.js";import"./stringifyLocale-BMPUsiav.js";import"./input-jo3goDR4.js";import"./chevron-right-Cjk-HvYK.js";import"./circle-eENTCEVT.js";import"./ExpandableTextTrigger-_IhaZ5im.js";import"./ellipsis-Be2sojDE.js";import"./plus-CjOgBVVM.js";import"./panel-left-close-B-09OZdU.js";import"./collapsible-Clx_FpOz.js";import"./useCollapsiblePanel-By72snYP.js";import"./search-field-DpJ5Lg1i.js";import"./index.module-LPyEgvGY.js";import"./checkbox-N6zN72Sw.js";import"./minus-LBppxXmt.js";import"./dialog-C3j1F8hO.js";import"./overlay-dialog-9d4oFPMz.js";import"./use-mobile-DD1_lPiH.js";import"./separator-DG9-XOmg.js";import"./sheet-DvHAUoAm.js";import"./skeleton-Bqtcu_hj.js";import"./panel-left-D9DkfazW.js";import"./resizable-Bgg8Q7qz.js";import"./grip-vertical-CrMeTnda.js";import"./panel-left-open-DSNVySc5.js";import"./link-BLfpTZLU.js";import"./GradientButton-CtPQ2DPS.js";import"./input-field-C7uOhGwj.js";import"./number-field-D4gITXge.js";import"./GradientIcon-CZ5awOon.js";import"./InfoAlert-DGQESaKQ.js";import"./circle-x-CuM_ybQ2.js";import"./circle-check-big-DV37blWA.js";import"./triangle-alert-CsRHjKus.js";import"./info-VrIrpNHN.js";import"./EmptyState-B018CoMR.js";import"./StatusIndicator-DYYjfeCH.js";import"./proxy-ai-PzNQRESV.js";import"./QuickActionCard-3QKGHVEg.js";import"./badge-h-1BWkpz.js";import"./AIComposer-BXaSjtTk.js";import"./message-square-DOyUlF_a.js";import"./layers-C51lkqp0.js";import"./prompt-input-DiV4rhsc.js";import"./textarea-BRyeuo5x.js";import"./file-upload-D3fImp5M.js";import"./arrow-up-right-_2AcwrF7.js";import"./sparkles-J3u52tlJ.js";import"./square-f2L8dpJ6.js";import"./arrow-up-CKEF8_eA.js";import"./book-open-Bd0jE3vd.js";import"./book-BvsMoj6Y.js";import"./sparkle-DV9Vz_Wn.js";import"./composed-trigger-BbdgBPP5.js";import"./accordion-d8bSI3UL.js";import"./accordion-B5M3HWOz.js";import"./form-De030Qdr.js";import"./label-TsleLH93.js";import"./sonner-DN2GaODP.js";import"./icons-CmF8CFzb.js";const{expect:s,userEvent:i,within:h}=__STORYBOOK_MODULE_TEST__;function v({guide:o,initialOpen:t=!1}){const[a,n]=O.useState(t);return e.jsxs("div",{className:"pf-story-ai-assistant-prompt-guidance-frame",children:[e.jsx(T,{onClick:()=>n(!0),children:"Open guidance"}),e.jsx("output",{className:"pf-story-ai-assistant-prompt-guidance-trigger-offset","aria-label":"Guidance state",children:a?"Open":"Closed"}),o==="prompt"&&e.jsx(x,{open:a,onOpenChange:n}),o==="formulation"&&e.jsx(w,{open:a,onOpenChange:n}),o==="ideas"&&e.jsx(b,{open:a,onOpenChange:n}),o==="regulatory"&&e.jsx(f,{open:a,onOpenChange:n})]})}const Le={title:"Patterns/ProxyAI/Prompt guidance",id:"patterns-ai-prompt-guidance",component:v,subcomponents:{PromptGuidePopUp:x,FormulationPlaybook:w,IdeasPlaybook:b,RegulatoryPlaybook:f},tags:["autodocs"],args:{guide:"prompt"},argTypes:{guide:{control:"inline-radio",options:["prompt","formulation","ideas","regulatory"]}},parameters:{layout:"fullscreen",docs:{description:{component:["The existing prompt guide and three playbooks render their actual translated content and shared ModalPanel. Choose the guide, then open it. These are contextual help surfaces for composing a request; no prompt is submitted and no assistant service is called.",`### API and composition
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
