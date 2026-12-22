import{j as t,r as A}from"./iframe-jmFQHutx.js";import{B as O}from"./button-B3V__4e4.js";import{P as x}from"./PromptGuidePopUp-DjWURIdS.js";import{R as f,I as w,F as v}from"./RegulatoryPlaybook-D_vQbqea.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BvoIJTwq.js";import"./useRender-D0-s_E1H.js";import"./useRenderElement-CODTPGFq.js";import"./Indicator-DrrqATtU.js";import"./cn-a2cGjBH1.js";import"./Button-xtY320Sr.js";import"./useButton-CKbX4LAa.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DxMMwgsQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BQmadGm3.js";import"./createLucideIcon-BLXKHNAn.js";import"./composed-typography-Dc3rcopf.js";import"./Typography-BxNE5e6T.js";import"./tooltip-CC_fao8G.js";/* empty css                 */import"./overlay-anchored-BYNZFAc3.js";import"./numeric-defaults-sbxQajHi.js";import"./TooltipProvider-CHsisWLV.js";import"./ReactStore-aMHUcP0b.js";import"./index-UvRuwxXL.js";import"./index-0BKDRGN-.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C4xdeIMg.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CNq6Nyv2.js";import"./with-selector-CV_3rQAX.js";import"./FloatingRootStore-2MDOTQOu.js";import"./useOpenChangeComplete-anrUjw-F.js";import"./useAnimationFrame-B0kBdADZ.js";import"./useOnMount-BVhOm4G9.js";import"./useTimeout-uj98EjGm.js";import"./useTransitionStatus-D-d_mqDE.js";import"./store-f1GVzL2E.js";import"./useValueAsRef-_g8ywxdU.js";import"./useBaseUiId-UPVEREkw.js";import"./safePolygon-C5KIVaV9.js";import"./useFocus-P14a6kOn.js";import"./usePopupHandleStore-fCalczXA.js";import"./FloatingPortalLite-CnNppex3.js";import"./usePositioner-BFYZgE4-.js";import"./DirectionContext-e1VoS9gl.js";import"./as-child-button-BNRd0ZkX.js";import"./overlay-events-B-AZ1aSp.js";/* empty css                            */import"./PopoverPopup-CPBoeoQ4.js";import"./useTriggerFocusGuards-BK7loaC1.js";import"./useOpenInteractionType-D9L-CpfJ.js";import"./useValueChanged-MlLv9_v_.js";import"./inertValue-D13Impme.js";import"./useTriggerSwitchTransition-3PXLLpUs.js";import"./useAnchoredPopupScrollLock-Dm7HHpuF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CDKOGhme.js";import"./PreviewCardPopup-JPhME3Dj.js";import"./use-group-length-qKvR2b3w.js";import"./useTranslation-BHVtm6mE.js";import"./sparkle-JE4ylUrv.js";import"./composed-trigger-DBI7a1M_.js";import"./index-nrbeYcj0.js";import"./badge-DiLNYXh9.js";import"./x-CYwVcXBG.js";import"./accordion-BwGWdkJO.js";import"./accordion-CYnHPNoK.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-Dmqfa7S_.js";import"./useControlled-BkHtcEU_.js";import"./CompositeList-DDOLSJx2.js";import"./useCompositeListItem-BnOp8J4K.js";import"./useCollapsiblePanel-Bo9LB2rC.js";import"./chevron-down-BzDg-wOm.js";import"./alert-yYtiOSto.js";import"./circle-alert-CeZJu115.js";import"./button-Dp_KxiPJ.js";import"./indicator-DIg-SdDw.js";import"./cn-M6QGW1UD.js";import"./info-Bjj9sLXW.js";import"./dialog-biI5WYjp.js";/* empty css               */import"./DialogRoot-BZf7Zh4j.js";import"./DialogTrigger-C9_VCHJd.js";const{expect:n,userEvent:r,waitFor:T,within:y}=__STORYBOOK_MODULE_TEST__;function k({guide:o,initialOpen:a=!1}){const[e,i]=A.useState(a);return t.jsxs("div",{className:"pf-story-ai-assistant-prompt-guidance-frame",children:[t.jsx(O,{onClick:()=>i(!0),children:"Open guidance"}),t.jsx("output",{className:"pf-story-ai-assistant-prompt-guidance-trigger-offset","aria-label":"Guidance state",children:e?"Open":"Closed"}),o==="prompt"&&t.jsx(x,{open:e,onOpenChange:i}),o==="formulation"&&t.jsx(v,{open:e,onOpenChange:i}),o==="ideas"&&t.jsx(w,{open:e,onOpenChange:i}),o==="regulatory"&&t.jsx(f,{open:e,onOpenChange:i})]})}const ct={title:"Patterns/ProxyAI/Prompt guidance",id:"patterns-ai-prompt-guidance",component:k,subcomponents:{PromptGuidePopUp:x,FormulationPlaybook:v,IdeasPlaybook:w,RegulatoryPlaybook:f},tags:["autodocs"],args:{guide:"prompt"},argTypes:{guide:{control:"inline-radio",options:["prompt","formulation","ideas","regulatory"]}},parameters:{layout:"fullscreen",docs:{description:{component:["The existing prompt guide and three playbooks render their actual translated content and the package Dialog. Choose the guide, then open it. These are contextual help surfaces for composing a request; no prompt is submitted and no assistant service is called.",`### API and composition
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
