import{j as t,r as A}from"./iframe-BoFvwZ_z.js";import{B as O}from"./button-C8mruwEN.js";import{P as x}from"./PromptGuidePopUp-BNrG8Kka.js";import{R as f,I as w,F as v}from"./RegulatoryPlaybook-IiMBgRKb.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-ktVhwQPs.js";import"./useRender-DTv5buBI.js";import"./useRenderElement-BlTF8QMs.js";import"./Indicator-DlXZ7P6o.js";import"./cn-a2cGjBH1.js";import"./Button-BLatih9R.js";import"./useButton-BIpOFsOv.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D9PLWPfG.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-u0UeDO1d.js";import"./createLucideIcon-w4K3RC7v.js";import"./composed-typography-DTe59aiP.js";import"./Typography-Cl7ZeNJZ.js";import"./tooltip-1KA7VHxS.js";/* empty css                 */import"./overlay-anchored-CuIth3TT.js";import"./numeric-defaults-sbxQajHi.js";import"./TooltipProvider-27rC1S3r.js";import"./ReactStore-DKArfAZy.js";import"./index-qocHUfK2.js";import"./index-C2Vl5HY8.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BrnBRUwd.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CgJka2z7.js";import"./with-selector-DjCCC1Jc.js";import"./FloatingRootStore-BGnDm86T.js";import"./useOpenChangeComplete-JHrhsJtC.js";import"./useAnimationFrame-S666-2mt.js";import"./useOnMount-Yhc9111a.js";import"./useTimeout-CgmL7EOZ.js";import"./useTransitionStatus-p027k2SE.js";import"./store-BSZ0lvNb.js";import"./useValueAsRef-CX3BV7-N.js";import"./useBaseUiId-Ban0aTrJ.js";import"./safePolygon-CGEchP5e.js";import"./useFocus-B28qOwEh.js";import"./usePopupHandleStore-DGOw_r75.js";import"./FloatingPortalLite-DyhN4Td3.js";import"./usePositioner-Cd59otKf.js";import"./DirectionContext-BF8gwR1H.js";import"./as-child-button-Cn3I3LUg.js";import"./overlay-events-C0OC9oR1.js";/* empty css                            */import"./PopoverPopup-CA2hBqFp.js";import"./useTriggerFocusGuards-D66S1Kb_.js";import"./useOpenInteractionType-CY0wWaJp.js";import"./useValueChanged-DA2Ri49U.js";import"./inertValue-CaaieSYX.js";import"./useTriggerSwitchTransition-Crk-514w.js";import"./useAnchoredPopupScrollLock-wLolPHmy.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BLLYRHFw.js";import"./PreviewCardPopup-Bghm-2c_.js";import"./use-group-length-CQ2gO4Bk.js";import"./useTranslation-S2ARtcfK.js";import"./sparkle-DrKzqWE4.js";import"./composed-trigger-BBoN8DPm.js";import"./index-D_uM02Q_.js";import"./badge-xI-DTDWs.js";import"./x-uTz959Xy.js";import"./accordion-abJ3G3b6.js";import"./accordion-BwCpH4ql.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-DVWQK3RE.js";import"./useControlled-BMcCD8Hy.js";import"./CompositeList-DQPfbZ5x.js";import"./useCompositeListItem-DgMAAj7P.js";import"./useCollapsiblePanel-gLvdEifJ.js";import"./chevron-down-gOnvCANw.js";import"./alert-wurqSUlu.js";import"./circle-alert-QhWkd4Qq.js";import"./button-CGPoJrmL.js";import"./plus-C2mY5nsH.js";import"./sparkles-0QZTPcLa.js";import"./indicator-CX1O0tZB.js";import"./cn-M6QGW1UD.js";import"./info-B9bElu1Q.js";import"./dialog-Qx_B3phQ.js";/* empty css               */import"./DialogRoot-LoMmeZNw.js";import"./DialogTrigger-DG5CWVaA.js";const{expect:n,userEvent:r,waitFor:T,within:y}=__STORYBOOK_MODULE_TEST__;function k({guide:o,initialOpen:a=!1}){const[e,i]=A.useState(a);return t.jsxs("div",{className:"pf-story-ai-assistant-prompt-guidance-frame",children:[t.jsx(O,{onClick:()=>i(!0),children:"Open guidance"}),t.jsx("output",{className:"pf-story-ai-assistant-prompt-guidance-trigger-offset","aria-label":"Guidance state",children:e?"Open":"Closed"}),o==="prompt"&&t.jsx(x,{open:e,onOpenChange:i}),o==="formulation"&&t.jsx(v,{open:e,onOpenChange:i}),o==="ideas"&&t.jsx(w,{open:e,onOpenChange:i}),o==="regulatory"&&t.jsx(f,{open:e,onOpenChange:i})]})}const mt={title:"Patterns/ProxyAI/Prompt guidance",id:"patterns-ai-prompt-guidance",component:k,subcomponents:{PromptGuidePopUp:x,FormulationPlaybook:v,IdeasPlaybook:w,RegulatoryPlaybook:f},tags:["autodocs"],args:{guide:"prompt"},argTypes:{guide:{control:"inline-radio",options:["prompt","formulation","ideas","regulatory"]}},parameters:{layout:"fullscreen",docs:{description:{component:["The existing prompt guide and three playbooks render their actual translated content and the package Dialog. Choose the guide, then open it. These are contextual help surfaces for composing a request; no prompt is submitted and no assistant service is called.",`### API and composition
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
}`,...g.parameters?.docs?.source}}};const dt=["Playground","OpenAndClose","Formulation","Ideas","Regulatory","Anatomy","AnatomyOpen","AnatomyFormulation"];export{u as Anatomy,g as AnatomyFormulation,s as AnatomyOpen,l as Formulation,m as Ideas,c as OpenAndClose,p as Playground,d as Regulatory,dt as __namedExportsOrder,mt as default};
