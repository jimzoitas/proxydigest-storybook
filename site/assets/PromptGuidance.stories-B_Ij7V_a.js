import{j as t,r as A}from"./iframe-DHcDB0YW.js";import{B as O}from"./button-BeaJcWfC.js";import{P as x}from"./PromptGuidePopUp-zNI00kjT.js";import{R as f,I as w,F as v}from"./RegulatoryPlaybook-B9ikwYyC.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DIzRze-N.js";import"./useRender-BJlFxVMz.js";import"./useRenderElement-DOmKKNlb.js";import"./Indicator-COj-y7mj.js";import"./cn-a2cGjBH1.js";import"./Button-Cwj-dxue.js";import"./useButton-DWp3Zw9Y.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BXm1TZes.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-fsYxXQ4K.js";import"./createLucideIcon-BasMycqt.js";import"./composed-typography-BVL8D24a.js";import"./Typography-BblNJcEe.js";import"./tooltip-C1Ut_m1A.js";/* empty css                 */import"./overlay-anchored-DriC98L4.js";import"./numeric-defaults-Da8AK_45.js";import"./TooltipProvider-B_4WuIfs.js";import"./ReactStore-Dguh_e7i.js";import"./index-B1RUuqpb.js";import"./index-B82iKqUg.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CyKaMdPu.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D9xBgxJh.js";import"./with-selector-BcMimMEQ.js";import"./FloatingRootStore-BjwuT0jR.js";import"./useOpenChangeComplete-CTUAqlry.js";import"./useAnimationFrame-C13GG-rO.js";import"./useOnMount-q0Dh6xEj.js";import"./useTimeout-2Sep51aK.js";import"./useTransitionStatus-MXwWujfm.js";import"./store-_iBGVssZ.js";import"./useValueAsRef-DHE9X3Xf.js";import"./useBaseUiId-CYJ716ff.js";import"./safePolygon-CP21T9_l.js";import"./useFocus-B2wLFbtG.js";import"./usePopupHandleStore-CK9vS8iT.js";import"./FloatingPortalLite-Ia80SNuw.js";import"./usePositioner-Dr3xMYiN.js";import"./DirectionContext-BsA0zXUG.js";import"./as-child-button-pBVSx_ve.js";import"./overlay-events-CRTom4RS.js";/* empty css                            */import"./PopoverPopup-DzxPUOg5.js";import"./useTriggerFocusGuards-DRhJBKhk.js";import"./useOpenInteractionType-CJJwLZKo.js";import"./useValueChanged-B_pZsCdI.js";import"./inertValue-jxQrE7sd.js";import"./useTriggerSwitchTransition-Dgyup_1x.js";import"./useAnchoredPopupScrollLock-BvRxezh5.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dv4ELNbK.js";import"./PreviewCardPopup-DUYPJ5P3.js";import"./use-group-length-DCUk0c6C.js";import"./useTranslation-2rwJI-UD.js";import"./sparkle-CIL5bkBr.js";import"./composed-trigger-C-x18lTT.js";import"./index-DXKuuKRR.js";import"./badge-5k7dhup7.js";import"./x-x8CSuHN5.js";import"./accordion-8ytb-cHA.js";import"./accordion-mfQJIAl2.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-Dh0xs6pF.js";import"./useControlled-6eABcNym.js";import"./CompositeList-vPDhSii-.js";import"./useCompositeListItem-D15fZ_PL.js";import"./useCollapsiblePanel-D5D9aIvp.js";import"./chevron-down-uo6G8Z6v.js";import"./alert-BaoJpYJ-.js";import"./circle-alert-uVnHossz.js";import"./button-BazRrJS_.js";import"./plus-C_B8zNQX.js";import"./sparkles-CHbjFVQx.js";import"./indicator-PYP3-bDh.js";import"./cn-M6QGW1UD.js";import"./info-QWWihoLk.js";import"./dialog-DVIUSedQ.js";/* empty css               */import"./DialogRoot-CGJr9O4w.js";import"./DialogTrigger-BpaTwKnj.js";const{expect:n,userEvent:r,waitFor:T,within:y}=__STORYBOOK_MODULE_TEST__;function k({guide:o,initialOpen:a=!1}){const[e,i]=A.useState(a);return t.jsxs("div",{className:"pf-story-ai-assistant-prompt-guidance-frame",children:[t.jsx(O,{onClick:()=>i(!0),children:"Open guidance"}),t.jsx("output",{className:"pf-story-ai-assistant-prompt-guidance-trigger-offset","aria-label":"Guidance state",children:e?"Open":"Closed"}),o==="prompt"&&t.jsx(x,{open:e,onOpenChange:i}),o==="formulation"&&t.jsx(v,{open:e,onOpenChange:i}),o==="ideas"&&t.jsx(w,{open:e,onOpenChange:i}),o==="regulatory"&&t.jsx(f,{open:e,onOpenChange:i})]})}const mt={title:"Patterns/ProxyAI/Prompt guidance",id:"patterns-ai-prompt-guidance",component:k,subcomponents:{PromptGuidePopUp:x,FormulationPlaybook:v,IdeasPlaybook:w,RegulatoryPlaybook:f},tags:["autodocs"],args:{guide:"prompt"},argTypes:{guide:{control:"inline-radio",options:["prompt","formulation","ideas","regulatory"]}},parameters:{layout:"fullscreen",docs:{description:{component:["The existing prompt guide and three playbooks render their actual translated content and the package Dialog. Choose the guide, then open it. These are contextual help surfaces for composing a request; no prompt is submitted and no assistant service is called.",`### API and composition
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
