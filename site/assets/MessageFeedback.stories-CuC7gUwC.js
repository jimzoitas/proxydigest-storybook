import{r as v,j as r}from"./iframe-DgB6_TQn.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-BrIi-bvs.js";import{B}from"./button-Di__WzA_.js";import{W as c,u as w,a as R,z as h,A as y,B as S,C as E}from"./store-C06mwmbH.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-Bxxr4pKS.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-Bi8cOLjG.js";import"./dialog-eSJQ5Nth.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-D_yrGY09.js";import"./overlay-events-DUu59deQ.js";import"./as-child-button-BYyan-IG.js";import"./AlertDialogTrigger-Dr8mtKkt.js";import"./DialogTrigger-DWk4YkR6.js";import"./useIsoLayoutEffect-Dc0UGiSO.js";import"./useRenderElement-L_-yD4f7.js";import"./useOpenInteractionType-D1pORXKQ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DppTVTR8.js";import"./useOnMount-BgM4xoak.js";import"./useAnimationFrame-SQxk_Z1v.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-SLjl9BE6.js";import"./index-DK8n_Vxq.js";import"./index-Pet-nxD3.js";import"./reason-parts-Cw7sl8gW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CSF73IXJ.js";import"./with-selector-BNsFD6wy.js";import"./useValueAsRef-3Oslc7er.js";import"./FloatingRootStore-Djryj_2k.js";import"./useOpenChangeComplete-BVDd5HP9.js";import"./useTransitionStatus-CLHSlF_w.js";import"./useValueChanged-X3I7t8G5.js";import"./store-Er4ncidu.js";import"./useButton-CMZIgM82.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-3pqkkew4.js";import"./composite-DrRmP47D.js";import"./inertValue-DgcyocPg.js";import"./usePopupHandleStore-Cqg31e2n.js";import"./DialogRoot-DKoUIjWg.js";import"./x-qDFVgAhg.js";import"./createLucideIcon-CtGtz6aO.js";import"./popover-CQDOm-mD.js";import"./overlay-anchored-BFI41QQi.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-B-a1lyxB.js";import"./useRender-puqXFuZz.js";import"./TooltipProvider-nxcAsF1S.js";import"./safePolygon-fv21I3f9.js";import"./useFocus-f93FTCpx.js";import"./FloatingPortalLite-DgVVKKJJ.js";import"./usePositioner-BEY3sxSO.js";import"./DirectionContext-35IpxPxF.js";import"./PopoverPopup-DqC6X8Z3.js";import"./useTriggerFocusGuards-Dgxd4b-R.js";import"./useTriggerSwitchTransition-Bs4Y7QFx.js";import"./useAnchoredPopupScrollLock-CV6L1F3n.js";import"./ToolbarRootContext-B1wa5CWY.js";import"./PreviewCardPopup-CijEOUFz.js";import"./use-group-length-VSFPvlKD.js";import"./thumbs-up-Cy0DmYHy.js";import"./ban-51z5yPHR.js";import"./index-B8k91cqS.js";import"./Indicator-CknyrcL2.js";import"./Button-CeAO5RHw.js";import"./loader-circle-DW3M_S2k.js";import"./index-BQtWxsvZ.js";import"./helpers-CeZ63UvM.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-_ixJQlk5.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BXxZRkDI.js";import"./scale-B3vl1Lxu.js";import"./flask-conical-DF-rwV7P.js";import"./square-pen-DQqtZU_2.js";import"./index-CB-oVAzM.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
