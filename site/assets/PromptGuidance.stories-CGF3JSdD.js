import{j as t,r as A}from"./iframe-473M46_c.js";import{B as O}from"./button-CGrNOuWK.js";import{P as x}from"./PromptGuidePopUp-xQXggMIT.js";import{R as f,I as w,F as v}from"./RegulatoryPlaybook-nR2055s_.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-sdR_fPxZ.js";import"./useRender-DC6iiNmO.js";import"./useRenderElement-D6w3pe3F.js";import"./Indicator-D6VB_unN.js";import"./cn-a2cGjBH1.js";import"./Button-LNBmCyG6.js";import"./useButton-C20_KlVT.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BYo7Nvzs.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DBPStCm4.js";import"./createLucideIcon-BWvRca_2.js";import"./composed-typography-CGDWrjBk.js";import"./Typography-CfmbGAUi.js";import"./tooltip-CBV_m_Ti.js";/* empty css                 */import"./overlay-anchored-diHCBmGe.js";import"./numeric-defaults-sbxQajHi.js";import"./TooltipProvider-HLccSbUK.js";import"./ReactStore-CNlkUu0G.js";import"./index-BVVHfLn_.js";import"./index-DhsfgeDh.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dn-mUsUm.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DS7V8_rc.js";import"./with-selector-CF55ebrP.js";import"./FloatingRootStore-D9UYe6p-.js";import"./useOpenChangeComplete-Codd9COy.js";import"./useAnimationFrame-CIaZOEhJ.js";import"./useOnMount-qTRCISn7.js";import"./useTimeout-D-xbTA-D.js";import"./useTransitionStatus-D7q-qPXt.js";import"./store-DKYcd1C5.js";import"./useValueAsRef-BTqmrD4b.js";import"./useBaseUiId-CHsVR87L.js";import"./safePolygon-sKEdlSjv.js";import"./useFocus-Nv_Pu-Hw.js";import"./usePopupHandleStore-aLEM-kgI.js";import"./FloatingPortalLite-mwr5OuUb.js";import"./usePositioner-CGBDuagx.js";import"./DirectionContext-CHLIBynv.js";import"./as-child-button-DtG226Z0.js";import"./overlay-events-BfMKLhac.js";/* empty css                            */import"./PopoverPopup-B2JXyjGz.js";import"./useTriggerFocusGuards-DsPZOKig.js";import"./useOpenInteractionType-Boz992ES.js";import"./useValueChanged-DupmZjRG.js";import"./inertValue-YXvUB7SR.js";import"./useTriggerSwitchTransition-Cpsv824o.js";import"./useAnchoredPopupScrollLock-V8ExjVhd.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BwiwQwam.js";import"./PreviewCardPopup-dVxybUcS.js";import"./use-group-length-BdBpmVoB.js";import"./useTranslation-IGoLVzQm.js";import"./sparkle-CiLkX8Tj.js";import"./composed-trigger-Bxl17SNK.js";import"./index-DdzFSEuX.js";import"./badge-DCXxWGa2.js";import"./x-CA17qf83.js";import"./accordion-C9YN1nwl.js";import"./accordion-BZHLZ26u.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-tosQlFDD.js";import"./useControlled-DyTO4puS.js";import"./CompositeList-DEkK2kMp.js";import"./useCompositeListItem-DgMvfa-a.js";import"./useCollapsiblePanel-Bf60O973.js";import"./chevron-down-Bi-156tg.js";import"./alert-BbaxP_Fv.js";import"./circle-alert-CIbmbAvE.js";import"./button-RVZfhR-y.js";import"./indicator-BC8qfmlw.js";import"./cn-M6QGW1UD.js";import"./info-B_Zy6uPU.js";import"./dialog-Cg7W1Six.js";/* empty css               */import"./DialogRoot-Bhsfd5X3.js";import"./DialogTrigger-WHEC78Xm.js";const{expect:n,userEvent:r,waitFor:T,within:y}=__STORYBOOK_MODULE_TEST__;function k({guide:o,initialOpen:a=!1}){const[e,i]=A.useState(a);return t.jsxs("div",{className:"pf-story-ai-assistant-prompt-guidance-frame",children:[t.jsx(O,{onClick:()=>i(!0),children:"Open guidance"}),t.jsx("output",{className:"pf-story-ai-assistant-prompt-guidance-trigger-offset","aria-label":"Guidance state",children:e?"Open":"Closed"}),o==="prompt"&&t.jsx(x,{open:e,onOpenChange:i}),o==="formulation"&&t.jsx(v,{open:e,onOpenChange:i}),o==="ideas"&&t.jsx(w,{open:e,onOpenChange:i}),o==="regulatory"&&t.jsx(f,{open:e,onOpenChange:i})]})}const ct={title:"Patterns/ProxyAI/Prompt guidance",id:"patterns-ai-prompt-guidance",component:k,subcomponents:{PromptGuidePopUp:x,FormulationPlaybook:v,IdeasPlaybook:w,RegulatoryPlaybook:f},tags:["autodocs"],args:{guide:"prompt"},argTypes:{guide:{control:"inline-radio",options:["prompt","formulation","ideas","regulatory"]}},parameters:{layout:"fullscreen",docs:{description:{component:["The existing prompt guide and three playbooks render their actual translated content and the package Dialog. Choose the guide, then open it. These are contextual help surfaces for composing a request; no prompt is submitted and no assistant service is called.",`### API and composition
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
