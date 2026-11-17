import{j as e,r as O}from"./iframe-BUYvqojb.js";import{B as T}from"./button-E1P9U0l7.js";import{P as x}from"./PromptGuidePopUp-CEBCFXmV.js";import{R as f,I as b,F as w}from"./RegulatoryPlaybook-MlZs8gAN.js";import"./preload-helper-PPVm8Dsz.js";import"./Indicator-s8N6TCvb.js";import"./loader-circle-DGnXu8Am.js";import"./composed-typography-CteEaQGM.js";import"./Text-C0MHWR1N.js";import"./SecondaryNavigation-DWuSJqRH.js";import"./dropdown-menu-C98lbUqj.js";import"./menu-CRzVkpHX.js";import"./Separator-QYl7fCgp.js";import"./stringifyLocale-BMPUsiav.js";import"./input-hpi2s7KK.js";import"./chevron-right-Bp52iU-K.js";import"./circle-BUHAxp54.js";import"./ExpandableTextTrigger-UFE-JrRd.js";import"./ellipsis-Ed3Q4w1e.js";import"./plus-BMhHet3E.js";import"./panel-left-close-BKKRWnw9.js";import"./collapsible-DzpN9VOt.js";import"./useCollapsiblePanel-DgktAVh1.js";import"./search-field-DJuMOTnx.js";import"./index.module-Qu6aMwLF.js";import"./checkbox-CUwwtwtS.js";import"./minus-BrWs8s8L.js";import"./dialog-CUkse23B.js";import"./overlay-dialog-DlAH9sob.js";import"./use-mobile-9YnURjwY.js";import"./separator-Dwk_2pS2.js";import"./sheet-BjvXOhzX.js";import"./skeleton-svpF5_iz.js";import"./panel-left-BBhoObVs.js";import"./resizable-kPIzhQqZ.js";import"./grip-vertical-DvDEcdFd.js";import"./panel-left-open-BBnThybZ.js";import"./link-BKB4ZxWr.js";import"./GradientButton-Br1a2ete.js";import"./input-field-m7pG2QA9.js";import"./number-field-BUX7ZIOF.js";import"./GradientIcon-BS3FLoDQ.js";import"./InfoAlert-CEJ9YGjJ.js";import"./circle-x-eCKVQOUX.js";import"./circle-check-big-BVtgRX8w.js";import"./triangle-alert-DcNDE-9R.js";import"./info-C0ASPgRd.js";import"./EmptyState-Cybye966.js";import"./StatusIndicator-Ch1uPuD9.js";import"./proxy-ai-BQbBiqH7.js";import"./QuickActionCard-Ciqip4KC.js";import"./badge-Cx_pE7N0.js";import"./AIComposer-YtgNQGEx.js";import"./message-square-D4noYE_t.js";import"./layers-CZD6EF1G.js";import"./prompt-input-Drr14PkY.js";import"./textarea-BfG51GQj.js";import"./file-upload-DXZy2fgy.js";import"./arrow-up-right-CdLcjPfD.js";import"./sparkles-BTWPUFRp.js";import"./square-Cn5Yewdx.js";import"./arrow-up-CulU8AR7.js";import"./book-open-ByZDKZZ8.js";import"./book-o2efcHVa.js";import"./sparkle-D_3Mya7f.js";import"./composed-trigger-F19u2Nwy.js";import"./accordion-BRDE0EQU.js";import"./accordion-QlntDXNi.js";import"./form-BnN1Jwl8.js";import"./label-D0aty6LX.js";import"./sonner-B1apx46Y.js";import"./icons-D6R9LlQF.js";const{expect:s,userEvent:i,within:h}=__STORYBOOK_MODULE_TEST__;function v({guide:o,initialOpen:t=!1}){const[a,n]=O.useState(t);return e.jsxs("div",{className:"pf-story-ai-assistant-prompt-guidance-frame",children:[e.jsx(T,{onClick:()=>n(!0),children:"Open guidance"}),e.jsx("output",{className:"pf-story-ai-assistant-prompt-guidance-trigger-offset","aria-label":"Guidance state",children:a?"Open":"Closed"}),o==="prompt"&&e.jsx(x,{open:a,onOpenChange:n}),o==="formulation"&&e.jsx(w,{open:a,onOpenChange:n}),o==="ideas"&&e.jsx(b,{open:a,onOpenChange:n}),o==="regulatory"&&e.jsx(f,{open:a,onOpenChange:n})]})}const Le={title:"Patterns/ProxyAI/Prompt guidance",id:"patterns-ai-prompt-guidance",component:v,subcomponents:{PromptGuidePopUp:x,FormulationPlaybook:w,IdeasPlaybook:b,RegulatoryPlaybook:f},tags:["autodocs"],args:{guide:"prompt"},argTypes:{guide:{control:"inline-radio",options:["prompt","formulation","ideas","regulatory"]}},parameters:{layout:"fullscreen",docs:{description:{component:["The existing prompt guide and three playbooks render their actual translated content and shared ModalPanel. Choose the guide, then open it. These are contextual help surfaces for composing a request; no prompt is submitted and no assistant service is called.",`### API and composition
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
