import{j as t,r as A}from"./iframe-BljgErXe.js";import{B as O}from"./button-C2tMgAYx.js";import{P as x}from"./PromptGuidePopUp-834TlZnL.js";import{R as f,I as w,F as v}from"./RegulatoryPlaybook-Dm46KErv.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-m8fhusil.js";import"./useRender-Bo6MnhBr.js";import"./useRenderElement-Dn5xL1n0.js";import"./Indicator-CiCiHonC.js";import"./cn-a2cGjBH1.js";import"./Button-B3TKnsrV.js";import"./useButton-cA-lhAxu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-SDfA5RFh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DsTbQeFv.js";import"./createLucideIcon-_Y3dXDYw.js";import"./composed-typography-DQ1MyZ2p.js";import"./Typography-DOGDBvrC.js";import"./tooltip-DCmr5gLo.js";/* empty css                 */import"./overlay-anchored-BmuJBY3a.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-ChHIYx_k.js";import"./ReactStore-CjnB_4Kj.js";import"./index-B__5Tu47.js";import"./index-DY_SXQ3i.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dh5QZP53.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CzL6mb_P.js";import"./with-selector-CAEKayiU.js";import"./FloatingRootStore-id1jxdQa.js";import"./useOpenChangeComplete-Colmwv6X.js";import"./useAnimationFrame-CfElf1XU.js";import"./useOnMount-MLAoHHzd.js";import"./useTimeout-cNe1pqXy.js";import"./useTransitionStatus-cf5iI7CY.js";import"./store-7SyPH1je.js";import"./useValueAsRef-CsMSaZDi.js";import"./useBaseUiId-oDVhQ6R-.js";import"./safePolygon-BnzZEm0S.js";import"./useFocus-D-b6YweI.js";import"./usePopupHandleStore-nufftRks.js";import"./FloatingPortalLite-CGdpBU5y.js";import"./usePositioner-Cjqalc8X.js";import"./DirectionContext-CN6Vp0XL.js";import"./as-child-button-BkZP1O3P.js";import"./overlay-events-Dy8mSE4v.js";/* empty css                            */import"./PopoverPopup-BAVXDrTh.js";import"./useTriggerFocusGuards-C4IhRiFS.js";import"./useOpenInteractionType-ZBA3rOVr.js";import"./useValueChanged-CiGSsfEr.js";import"./inertValue-Do5_Jgz2.js";import"./useTriggerSwitchTransition-BlJPVkUv.js";import"./useAnchoredPopupScrollLock-Cx9_Szh3.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dk-kOt5D.js";import"./PreviewCardPopup-szYxXT8K.js";import"./use-group-length-DieNwlPN.js";import"./useTranslation-DOlUuXHz.js";import"./sparkle-D-BGxKhl.js";import"./composed-trigger-Sx66z6Rg.js";import"./index-DGfxMz0R.js";import"./badge-DJfWGbXY.js";import"./x-BKkbvxHR.js";import"./accordion-C3gQ2Cc3.js";import"./accordion-DSdSzmll.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-D8DgxaWJ.js";import"./useControlled-BIz0Uo1u.js";import"./CompositeList-1VNKkXwE.js";import"./useCompositeListItem-F1j6LP_v.js";import"./useCollapsiblePanel-Cj2iVqAW.js";import"./chevron-down-IwH_yOCk.js";import"./alert-BInJgE2E.js";import"./circle-alert-BDaTMzyF.js";import"./button-CABhkxux.js";import"./indicator-DH4EDUlB.js";import"./cn-M6QGW1UD.js";import"./info-BkWyaDOZ.js";import"./dialog-DW419yY7.js";/* empty css               */import"./DialogRoot-B2e9-a4s.js";import"./DialogTrigger-IPjyYif3.js";const{expect:n,userEvent:r,waitFor:T,within:y}=__STORYBOOK_MODULE_TEST__;function k({guide:o,initialOpen:a=!1}){const[e,i]=A.useState(a);return t.jsxs("div",{className:"pf-story-ai-assistant-prompt-guidance-frame",children:[t.jsx(O,{onClick:()=>i(!0),children:"Open guidance"}),t.jsx("output",{className:"pf-story-ai-assistant-prompt-guidance-trigger-offset","aria-label":"Guidance state",children:e?"Open":"Closed"}),o==="prompt"&&t.jsx(x,{open:e,onOpenChange:i}),o==="formulation"&&t.jsx(v,{open:e,onOpenChange:i}),o==="ideas"&&t.jsx(w,{open:e,onOpenChange:i}),o==="regulatory"&&t.jsx(f,{open:e,onOpenChange:i})]})}const ct={title:"Patterns/ProxyAI/Prompt guidance",id:"patterns-ai-prompt-guidance",component:k,subcomponents:{PromptGuidePopUp:x,FormulationPlaybook:v,IdeasPlaybook:w,RegulatoryPlaybook:f},tags:["autodocs"],args:{guide:"prompt"},argTypes:{guide:{control:"inline-radio",options:["prompt","formulation","ideas","regulatory"]}},parameters:{layout:"fullscreen",docs:{description:{component:["The existing prompt guide and three playbooks render their actual translated content and the package Dialog. Choose the guide, then open it. These are contextual help surfaces for composing a request; no prompt is submitted and no assistant service is called.",`### API and composition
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
