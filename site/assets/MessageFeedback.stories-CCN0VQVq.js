import{r as v,j as r}from"./iframe-BmFy8gx5.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-CCtUrC4S.js";import{B}from"./button-B7MOjuOw.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-nXYqQJGc.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-BCuccnjF.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-D1njPnFX.js";import"./dialog-DECZwsVV.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BES6FVSh.js";import"./overlay-events-D0PSJZY4.js";import"./as-child-button-Czd0pmNM.js";import"./AlertDialogTrigger-OKMyzpbs.js";import"./DialogTrigger-CRHqnEid.js";import"./useIsoLayoutEffect-CMpXMOSj.js";import"./useRenderElement-BRUWmUsH.js";import"./useOpenInteractionType-BWk5PnIl.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-CssjjJGf.js";import"./useOnMount-BomyEwcx.js";import"./useAnimationFrame-DJZ-Hyvf.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-XvlN-JED.js";import"./index-C0HSthtJ.js";import"./index-Bl0Mu4Nq.js";import"./reason-parts-Chyi0V44.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-3ar1Hagy.js";import"./with-selector-CDNp6q0B.js";import"./useValueAsRef-BJ_y1Q__.js";import"./FloatingRootStore-H7qyCmbS.js";import"./useOpenChangeComplete-jlh0XFma.js";import"./useTransitionStatus-Cy6IttdT.js";import"./useValueChanged-BtNHf73Z.js";import"./store-CUd645-I.js";import"./useButton-D27Z3OPS.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-C8bLMbVc.js";import"./composite-DrRmP47D.js";import"./inertValue-DGzx0XV9.js";import"./usePopupHandleStore-vh2OUiQT.js";import"./DialogRoot-Bn1vPAFR.js";import"./x-bxYnASmj.js";import"./createLucideIcon-DdAF4A4O.js";import"./popover-Cj5FIi4i.js";import"./overlay-anchored-DuX74vK_.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-BgtoY8HU.js";import"./useRender-C1RI1sQf.js";import"./TooltipProvider-CQhoald4.js";import"./safePolygon-Cf6fROb1.js";import"./useFocus--awnJvLy.js";import"./FloatingPortalLite-D_5Htb0x.js";import"./usePositioner-BhJhsC1_.js";import"./DirectionContext-BZDtEjic.js";import"./PopoverPopup-B4SYvDOu.js";import"./useTriggerFocusGuards-BsfKUEfr.js";import"./useTriggerSwitchTransition-CtWKcz9k.js";import"./useAnchoredPopupScrollLock-Cp6rWloy.js";import"./ToolbarRootContext-CKQCJuKM.js";import"./PreviewCardPopup-Bd_u0ACG.js";import"./use-group-length-CjXeQWZA.js";import"./thumbs-up-Dh4i1Qyk.js";import"./ban-xMahltWe.js";import"./index-B8k91cqS.js";import"./Indicator-AUZB7aDo.js";import"./Button-BEI8A76w.js";import"./loader-circle-BM-vnDPm.js";import"./index-BQtWxsvZ.js";import"./helpers-Cpp8s6e4.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-D4I-nucE.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-RcSCrUK3.js";import"./scale-Dp9gwdXY.js";import"./flask-conical-BHPim29m.js";import"./square-pen-CUIGyD3Z.js";import"./index-Byu4xxwg.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
