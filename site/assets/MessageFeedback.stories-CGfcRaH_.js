import{r as v,j as r}from"./iframe-Cm8XDXTZ.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-D2sIz8hB.js";import{B}from"./button-BplgiA2a.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-D90KbNR6.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-DZ5PiTkj.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-B2y5RPUz.js";import"./dialog-VQv2YLUY.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DCO2CHOw.js";import"./overlay-events-c7RA8HHn.js";import"./as-child-button-B8etv9of.js";import"./AlertDialogTrigger-B_-OLgxX.js";import"./DialogTrigger-DtDfZxum.js";import"./useIsoLayoutEffect-CndzBRSb.js";import"./useRenderElement-D7iaB06C.js";import"./useOpenInteractionType-COu2JRzR.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BlAYcMUM.js";import"./useOnMount-B8gkOYIQ.js";import"./useAnimationFrame-XHleqANX.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-Cx6cpOQ0.js";import"./index-316G9KSM.js";import"./index-CfxTaUhc.js";import"./reason-parts-D2rMawbO.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CrggaeE8.js";import"./with-selector-DqwbUvDa.js";import"./useValueAsRef-B29S8KL-.js";import"./FloatingRootStore-BALYy6iI.js";import"./useOpenChangeComplete-DYXpVcpa.js";import"./useTransitionStatus-BcVNt6sM.js";import"./useValueChanged-7c5gkoeD.js";import"./store-CJZtUkBm.js";import"./useButton-C-4nx-XH.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-Bf3Ir72F.js";import"./composite-DrRmP47D.js";import"./inertValue-DY2d2EZi.js";import"./usePopupHandleStore-C0j3Y4yr.js";import"./DialogRoot-BoWSpb1J.js";import"./x-KsEJq6Q_.js";import"./createLucideIcon-By-PM0Zb.js";import"./popover-o53JHfw9.js";import"./overlay-anchored-HErYarpx.js";import"./numeric-defaults-DSEJjs7i.js";import"./slot-3deyUbQF.js";import"./useRender-4GSQzabl.js";import"./TooltipProvider-Debrp998.js";import"./safePolygon-BZIlSUpC.js";import"./useFocus-CO-CoRGF.js";import"./FloatingPortalLite-DFGxb4vE.js";import"./usePositioner-CzwRUkoV.js";import"./DirectionContext-CpxcLS4n.js";import"./PopoverPopup-C7liE7Qh.js";import"./useTriggerFocusGuards-8FGn7JSH.js";import"./useTriggerSwitchTransition-3GeH5qV2.js";import"./useAnchoredPopupScrollLock-Cj3VEbSF.js";import"./ToolbarRootContext-CU7WjHCR.js";import"./PreviewCardPopup-7AP-LYg3.js";import"./use-group-length-BPX66G11.js";import"./thumbs-up-VFQJLoPF.js";import"./ban-fIwQhpLO.js";import"./index-B8k91cqS.js";import"./Indicator-REpy4HqM.js";import"./Button-DZ_CYnzd.js";import"./loader-circle-BUcpWBb6.js";import"./index-BQtWxsvZ.js";import"./helpers-Ba47YW2T.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DPRrUrJ_.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BkXAj2rh.js";import"./scale-DHw5invH.js";import"./flask-conical-Zf9RGC8t.js";import"./square-pen-C4f1U5vQ.js";import"./index-nr2TOmEY.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", {
      name: "Positive feedback"
    }));
    await userEvent.click(within(document.body).getByRole("button", {
      name: getFeedbackOptions(args.scope, "positive")[0].label
    }));
    await expect(c.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending");
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeDisabled();
    await userEvent.click(c.getByRole("button", {
      name: "Clear local feedback"
    }));
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeEnabled();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "positive"
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const button = c.getByRole("button", {
      name: "Positive feedback"
    });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(c.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending");
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "negative"
  }
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    pending: true
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeDisabled();
    await expect(c.getByRole("button", {
      name: "Negative feedback"
    })).toBeDisabled();
  }
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    scope: WebSocketScopeSchema.enum.regulatory_agent
  }
}`,...u.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "positive"
  }
}`,...s.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...s.parameters?.docs?.description}}};const mt=["Playground","PositiveSelection","NegativeSelection","Pending","RegulatoryReasons","AnatomySelected"];export{s as AnatomySelected,d as NegativeSelection,l as Pending,p as Playground,m as PositiveSelection,u as RegulatoryReasons,mt as __namedExportsOrder,pt as default};
