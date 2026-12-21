import{j as t,r as A}from"./iframe-DgB6_TQn.js";import{B as O}from"./button-Di__WzA_.js";import{P as x}from"./PromptGuidePopUp-BIB3MrDl.js";import{R as f,I as w,F as v}from"./RegulatoryPlaybook-BzXyleWd.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B-a1lyxB.js";import"./useRender-puqXFuZz.js";import"./useRenderElement-L_-yD4f7.js";import"./Indicator-CknyrcL2.js";import"./cn-a2cGjBH1.js";import"./Button-CeAO5RHw.js";import"./useButton-CMZIgM82.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Dc0UGiSO.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DW3M_S2k.js";import"./createLucideIcon-CtGtz6aO.js";import"./composed-typography-3PqgJSBG.js";import"./Typography-Dxq6I5BE.js";import"./tooltip-D1wMXNpW.js";/* empty css                 */import"./overlay-anchored-BFI41QQi.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-nxcAsF1S.js";import"./ReactStore-SLjl9BE6.js";import"./index-DK8n_Vxq.js";import"./index-Pet-nxD3.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Cw7sl8gW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CSF73IXJ.js";import"./with-selector-BNsFD6wy.js";import"./FloatingRootStore-Djryj_2k.js";import"./useOpenChangeComplete-BVDd5HP9.js";import"./useAnimationFrame-SQxk_Z1v.js";import"./useOnMount-BgM4xoak.js";import"./useTimeout-DppTVTR8.js";import"./useTransitionStatus-CLHSlF_w.js";import"./store-Er4ncidu.js";import"./useValueAsRef-3Oslc7er.js";import"./useBaseUiId-3pqkkew4.js";import"./safePolygon-fv21I3f9.js";import"./useFocus-f93FTCpx.js";import"./usePopupHandleStore-Cqg31e2n.js";import"./FloatingPortalLite-DgVVKKJJ.js";import"./usePositioner-BEY3sxSO.js";import"./DirectionContext-35IpxPxF.js";import"./as-child-button-BYyan-IG.js";import"./overlay-events-DUu59deQ.js";/* empty css                            */import"./PopoverPopup-DqC6X8Z3.js";import"./useTriggerFocusGuards-Dgxd4b-R.js";import"./useOpenInteractionType-D1pORXKQ.js";import"./useValueChanged-X3I7t8G5.js";import"./inertValue-DgcyocPg.js";import"./useTriggerSwitchTransition-Bs4Y7QFx.js";import"./useAnchoredPopupScrollLock-CV6L1F3n.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B1wa5CWY.js";import"./PreviewCardPopup-CijEOUFz.js";import"./use-group-length-VSFPvlKD.js";import"./useTranslation-BJFojVGK.js";import"./sparkle-u3A0Matu.js";import"./composed-trigger-Bxxr4pKS.js";import"./index-CB-oVAzM.js";import"./badge-CFW4jsj8.js";import"./x-qDFVgAhg.js";import"./accordion-BmEHaqHb.js";import"./accordion-CLE9GUtZ.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-L_P6M1Q6.js";import"./useControlled-TRCF0x9O.js";import"./CompositeList-D4xYTYXZ.js";import"./useCompositeListItem-C_ZjTxPm.js";import"./useCollapsiblePanel-JzsVihvJ.js";import"./chevron-down-DwkO4O8b.js";import"./alert-ywR0IZ-t.js";import"./circle-alert-nm6yAmjv.js";import"./button-BYpy7_0f.js";import"./indicator-USmZh3Rc.js";import"./cn-M6QGW1UD.js";import"./info-DVHbE_LK.js";import"./dialog-CxkzcRVv.js";/* empty css               */import"./DialogRoot-DKoUIjWg.js";import"./DialogTrigger-DWk4YkR6.js";const{expect:n,userEvent:r,waitFor:T,within:y}=__STORYBOOK_MODULE_TEST__;function k({guide:o,initialOpen:a=!1}){const[e,i]=A.useState(a);return t.jsxs("div",{className:"pf-story-ai-assistant-prompt-guidance-frame",children:[t.jsx(O,{onClick:()=>i(!0),children:"Open guidance"}),t.jsx("output",{className:"pf-story-ai-assistant-prompt-guidance-trigger-offset","aria-label":"Guidance state",children:e?"Open":"Closed"}),o==="prompt"&&t.jsx(x,{open:e,onOpenChange:i}),o==="formulation"&&t.jsx(v,{open:e,onOpenChange:i}),o==="ideas"&&t.jsx(w,{open:e,onOpenChange:i}),o==="regulatory"&&t.jsx(f,{open:e,onOpenChange:i})]})}const ct={title:"Patterns/ProxyAI/Prompt guidance",id:"patterns-ai-prompt-guidance",component:k,subcomponents:{PromptGuidePopUp:x,FormulationPlaybook:v,IdeasPlaybook:w,RegulatoryPlaybook:f},tags:["autodocs"],args:{guide:"prompt"},argTypes:{guide:{control:"inline-radio",options:["prompt","formulation","ideas","regulatory"]}},parameters:{layout:"fullscreen",docs:{description:{component:["The existing prompt guide and three playbooks render their actual translated content and the package Dialog. Choose the guide, then open it. These are contextual help surfaces for composing a request; no prompt is submitted and no assistant service is called.",`### API and composition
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
