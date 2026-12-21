import{j as t,r as A}from"./iframe-e4GkndCw.js";import{B as O}from"./button-DGQPXtWm.js";import{P as x}from"./PromptGuidePopUp-DueFS6rU.js";import{R as f,I as w,F as v}from"./RegulatoryPlaybook-D6L6ZLR9.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B1wocYn3.js";import"./useRender-Dcr7145s.js";import"./useRenderElement-CIorEerc.js";import"./Indicator-C-qM3-py.js";import"./cn-a2cGjBH1.js";import"./Button-Caiqi9EH.js";import"./useButton-Cu4NxQw5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-eQlzcyxz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DKYHTCU-.js";import"./createLucideIcon-Zgh6Z72Q.js";import"./composed-typography-CKYUf8gd.js";import"./Typography-BhrQ5rKz.js";import"./tooltip-V44I-02F.js";/* empty css                 */import"./overlay-anchored-Cv9Yy-5a.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-DuF8dQDr.js";import"./ReactStore-CqRh0BzA.js";import"./index-BrUW40lK.js";import"./index-y0pqZEJY.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CdR_ojJS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-44864n22.js";import"./with-selector-DhD6NOJ8.js";import"./FloatingRootStore-BT8ANM8k.js";import"./useOpenChangeComplete-Dew7RMG-.js";import"./useAnimationFrame-CcxU5xID.js";import"./useOnMount-B1gzZUP7.js";import"./useTimeout-D1mTJjOu.js";import"./useTransitionStatus-ACFbRIoP.js";import"./store-BNKNej4X.js";import"./useValueAsRef-5aIXhhS9.js";import"./useBaseUiId-CL5lvkCs.js";import"./safePolygon-CLyXM2LM.js";import"./useFocus-Cpp3CRHv.js";import"./usePopupHandleStore-Og020DOz.js";import"./FloatingPortalLite-DnJhP3_o.js";import"./usePositioner-DhGL-nnj.js";import"./DirectionContext-BjWJHpT0.js";import"./as-child-button-BeWgBCUP.js";import"./overlay-events-BK8Y_NnK.js";/* empty css                            */import"./PopoverPopup-VwmVCUxG.js";import"./useTriggerFocusGuards-UYIZoHsx.js";import"./useOpenInteractionType-CmqERKIh.js";import"./useValueChanged-kH9dhgK5.js";import"./inertValue-BjTa_FpR.js";import"./useTriggerSwitchTransition-DH04dQ7t.js";import"./useAnchoredPopupScrollLock-CULL6EoY.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Cvb1KjoM.js";import"./PreviewCardPopup-BIFWVAds.js";import"./use-group-length-Ded0gxNf.js";import"./useTranslation-CI8gkVlD.js";import"./sparkle-D47B9A08.js";import"./composed-trigger-CriuzzLy.js";import"./index-Cpbyxjw5.js";import"./badge-hEDaiw9X.js";import"./x-Bq5xXUQV.js";import"./accordion-C9b5z2l-.js";import"./accordion-DkKSLdn0.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-7V-MUFne.js";import"./useControlled-0Olj_Yfb.js";import"./CompositeList-CB1qCOGs.js";import"./useCompositeListItem-BCg0Z4Vw.js";import"./useCollapsiblePanel-CgNcaEZP.js";import"./chevron-down-DKId3sxL.js";import"./alert-zbtTXpMc.js";import"./circle-alert-CUgXAqW7.js";import"./button-rN-B7r-i.js";import"./indicator-Cv8H8uuS.js";import"./cn-M6QGW1UD.js";import"./info-CJNo5mIA.js";import"./dialog-BgT16I4f.js";/* empty css               */import"./DialogRoot-Czt3yzC_.js";import"./DialogTrigger-C1MxB3lz.js";const{expect:n,userEvent:r,waitFor:T,within:y}=__STORYBOOK_MODULE_TEST__;function k({guide:o,initialOpen:a=!1}){const[e,i]=A.useState(a);return t.jsxs("div",{className:"pf-story-ai-assistant-prompt-guidance-frame",children:[t.jsx(O,{onClick:()=>i(!0),children:"Open guidance"}),t.jsx("output",{className:"pf-story-ai-assistant-prompt-guidance-trigger-offset","aria-label":"Guidance state",children:e?"Open":"Closed"}),o==="prompt"&&t.jsx(x,{open:e,onOpenChange:i}),o==="formulation"&&t.jsx(v,{open:e,onOpenChange:i}),o==="ideas"&&t.jsx(w,{open:e,onOpenChange:i}),o==="regulatory"&&t.jsx(f,{open:e,onOpenChange:i})]})}const ct={title:"Patterns/ProxyAI/Prompt guidance",id:"patterns-ai-prompt-guidance",component:k,subcomponents:{PromptGuidePopUp:x,FormulationPlaybook:v,IdeasPlaybook:w,RegulatoryPlaybook:f},tags:["autodocs"],args:{guide:"prompt"},argTypes:{guide:{control:"inline-radio",options:["prompt","formulation","ideas","regulatory"]}},parameters:{layout:"fullscreen",docs:{description:{component:["The existing prompt guide and three playbooks render their actual translated content and the package Dialog. Choose the guide, then open it. These are contextual help surfaces for composing a request; no prompt is submitted and no assistant service is called.",`### API and composition
Each source accepts controlled open and onOpenChange. The host owns visibility and placement. The dialog and its backdrop mount inside the opening AI panel or Home surface. A large dialog fits within that host and scrolls its long content internally. Prompt guidance is a static role/task/context/reasoning/output/conditions reference; the playbooks use their real accordions, with Formulation initially opening Start here. Their different authored content is retained, not rewritten as story data.`,`### Interaction boundaries
Both Close buttons and Escape dismiss the dialog and return focus. The three playbooks also close when their own backdrop is pressed. The Prompt Guide closes only by an explicit action. The named footer Close action is exercised below. Formulation's copy-prompt actions depend on browser clipboard permission and are not exercised here.`].join(`

`)}}}},b=async({canvasElement:o,args:a})=>{const e=y(o);if(await r.click(e.getByRole("button",{name:"Open guidance"})),await n(e.getByLabelText("Guidance state")).toHaveTextContent("Open"),a.guide==="formulation"||a.guide==="regulatory"){const i=a.guide==="formulation"?"Create New Recipe":"Regulatory Question";await r.click(e.getByRole("button",{name:i})),await T(async()=>{const h=e.getByRole("note");await n(h).toHaveAttribute("data-variant","warning"),await n(h.querySelector(":scope > svg")).toHaveAttribute("aria-hidden","true"),await n(y(h).getByRole("list")).toBeVisible()})}await r.click(e.getAllByRole("button",{name:"Close"}).slice(-1)[0]),await n(e.getByLabelText("Guidance state")).toHaveTextContent("Closed")},p={args:{initialOpen:!0},parameters:{docs:{story:{inline:!1,height:800},description:{story:"The actual surface is open on initial render; no playback is required to see the component. Use the separate interaction examples to exercise opening and dismissal."}}},play:async()=>{await T(()=>n(y(document.body).getByRole("dialog")).toBeVisible())}},c={play:b},l={args:{guide:"formulation"},play:b},m={args:{guide:"ideas"},play:async({canvasElement:o})=>{const a=y(o);await r.click(a.getByRole("button",{name:"Open guidance"}));const e=a.getByRole("button",{name:"Ideas Assistant"});await r.click(e),await n(e).toHaveAttribute("aria-expanded","true"),await n(a.getByText("Try asking:")).toBeVisible(),await r.click(a.getAllByRole("button",{name:"Close"}).slice(-1)[0])}},d={args:{guide:"regulatory"},play:b},u={render:o=>t.jsxs("div",{children:[t.jsxs("ol",{children:[t.jsx("li",{children:"The host trigger owns controlled visibility."}),t.jsx("li",{children:"The package Dialog supplies the dialog title, named icon close, focus containment and Escape restoration."}),t.jsx("li",{children:"The guidance content keeps its accordions and copy-prompt actions. Formulation and Regulatory tips use a warning Alert with a decorative Info icon and a list of tips."}),t.jsx("li",{children:"The footer provides a persistent Close action."})]}),t.jsx(k,{...o})]})},s={args:{initialOpen:!0}},g={args:{initialOpen:!0,guide:"formulation"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
    await waitFor(() => expect(within(document.body).getByRole("dialog")).toBeVisible());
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
          The package Dialog supplies the dialog title, named icon close, focus
          containment and Escape restoration.
        </li>
        <li>
          The guidance content keeps its accordions and copy-prompt actions.
          Formulation and Regulatory tips use a warning Alert with a decorative
          Info icon and a list of tips.
        </li>
        <li>The footer provides a persistent Close action.</li>
      </ol>
      <PromptGuidanceExample {...args} />
    </div>
}`,...u.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    initialOpen: true
  }
}`,...s.parameters?.docs?.source},description:{story:"Anatomy renders the actual controlled panel, without a synthetic screenshot or authored play.",...s.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    initialOpen: true,
    guide: "formulation"
  }
}`,...g.parameters?.docs?.source}}};const lt=["Playground","OpenAndClose","Formulation","Ideas","Regulatory","Anatomy","AnatomyOpen","AnatomyFormulation"];export{u as Anatomy,g as AnatomyFormulation,s as AnatomyOpen,l as Formulation,m as Ideas,c as OpenAndClose,p as Playground,d as Regulatory,lt as __namedExportsOrder,ct as default};
