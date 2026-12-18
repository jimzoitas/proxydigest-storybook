import{r as v,j as r}from"./iframe-D6k73QMm.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-i2uMuRcP.js";import{B}from"./button-CuQL0w_j.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-DGOAS2rA.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-CN8d9bC3.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-FGKJB8Ir.js";import"./dialog-B8KXm6Ez.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BOnM4-_W.js";import"./overlay-events-XkVvRHMn.js";import"./as-child-button-CQbg43mK.js";import"./AlertDialogTrigger-BaH5Jl3e.js";import"./DialogTrigger-DfQcWuo3.js";import"./useIsoLayoutEffect-8VCqzGXI.js";import"./useRenderElement-DLWMr79r.js";import"./useOpenInteractionType-FeVgB573.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-6_PgqXpK.js";import"./useOnMount-DgOuQNCk.js";import"./useAnimationFrame-BfsboZNv.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DtOnUjMs.js";import"./index-DfV0GzNF.js";import"./index-CRaZcbcB.js";import"./reason-parts-DWHT1-1V.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-B4KGj2P0.js";import"./with-selector-Df0JNg6p.js";import"./useValueAsRef-CaeD96w0.js";import"./FloatingRootStore-BYoLQQJX.js";import"./useOpenChangeComplete-Fn1d6fBb.js";import"./useTransitionStatus-C7fwhdXF.js";import"./useValueChanged-BCK7ajwh.js";import"./store-B79kwABN.js";import"./useButton-Bd7_r3dI.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CwyRumm4.js";import"./composite-DrRmP47D.js";import"./inertValue-CtMJa9AT.js";import"./usePopupHandleStore-Bpa3Akzr.js";import"./DialogRoot-C7gQ1_ff.js";import"./x-D9dUdEcc.js";import"./createLucideIcon-52Hc16Tq.js";import"./popover-BZB5BZWV.js";import"./overlay-anchored-B_5nE3uV.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-CoQ8frr6.js";import"./useRender-Lj5gCJuO.js";import"./TooltipProvider-bl8ZCcll.js";import"./safePolygon-C075Vuvf.js";import"./useFocus-BM4Wq0zy.js";import"./FloatingPortalLite-mhAbl8KQ.js";import"./usePositioner-TgvubrMy.js";import"./DirectionContext-5djFap7b.js";import"./PopoverPopup-CcHaGXpn.js";import"./useTriggerFocusGuards-Bw7bFX1K.js";import"./useTriggerSwitchTransition-DLz2vs2l.js";import"./useAnchoredPopupScrollLock-Bdw3rxd9.js";import"./ToolbarRootContext-Ce47K-dZ.js";import"./PreviewCardPopup-CbQTPZFu.js";import"./use-group-length-qLfaEa-6.js";import"./thumbs-up-sJflorY8.js";import"./ban-Cly1D1Nc.js";import"./index-B8k91cqS.js";import"./Indicator-CWOPgUgm.js";import"./Button-Cb3enDwM.js";import"./loader-circle-Cg2NAaA6.js";import"./index-BQtWxsvZ.js";import"./helpers-B-PSiRNB.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-14_Hw-lQ.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DRGqT8lh.js";import"./scale-nLHLA_8H.js";import"./flask-conical-B1EE1fuE.js";import"./square-pen-DJychH9U.js";import"./index-CwxUE_c4.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
