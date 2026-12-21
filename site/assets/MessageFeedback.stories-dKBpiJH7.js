import{r as v,j as r}from"./iframe-e4GkndCw.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-BJAvtR3t.js";import{B}from"./button-DGQPXtWm.js";import{W as c,u as w,a as R,z as h,A as y,B as S,C as E}from"./store-C9gckDa-.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-CriuzzLy.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-Gf99zUPk.js";import"./dialog-BbKy8kn2.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-6CoAVHrp.js";import"./overlay-events-BK8Y_NnK.js";import"./as-child-button-BeWgBCUP.js";import"./AlertDialogTrigger-B3C981iQ.js";import"./DialogTrigger-C1MxB3lz.js";import"./useIsoLayoutEffect-eQlzcyxz.js";import"./useRenderElement-CIorEerc.js";import"./useOpenInteractionType-CmqERKIh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-D1mTJjOu.js";import"./useOnMount-B1gzZUP7.js";import"./useAnimationFrame-CcxU5xID.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CqRh0BzA.js";import"./index-BrUW40lK.js";import"./index-y0pqZEJY.js";import"./reason-parts-CdR_ojJS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-44864n22.js";import"./with-selector-DhD6NOJ8.js";import"./useValueAsRef-5aIXhhS9.js";import"./FloatingRootStore-BT8ANM8k.js";import"./useOpenChangeComplete-Dew7RMG-.js";import"./useTransitionStatus-ACFbRIoP.js";import"./useValueChanged-kH9dhgK5.js";import"./store-BNKNej4X.js";import"./useButton-Cu4NxQw5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CL5lvkCs.js";import"./composite-DrRmP47D.js";import"./inertValue-BjTa_FpR.js";import"./usePopupHandleStore-Og020DOz.js";import"./DialogRoot-Czt3yzC_.js";import"./x-Bq5xXUQV.js";import"./createLucideIcon-Zgh6Z72Q.js";import"./popover-Ds_ekoUv.js";import"./overlay-anchored-Cv9Yy-5a.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-B1wocYn3.js";import"./useRender-Dcr7145s.js";import"./TooltipProvider-DuF8dQDr.js";import"./safePolygon-CLyXM2LM.js";import"./useFocus-Cpp3CRHv.js";import"./FloatingPortalLite-DnJhP3_o.js";import"./usePositioner-DhGL-nnj.js";import"./DirectionContext-BjWJHpT0.js";import"./PopoverPopup-VwmVCUxG.js";import"./useTriggerFocusGuards-UYIZoHsx.js";import"./useTriggerSwitchTransition-DH04dQ7t.js";import"./useAnchoredPopupScrollLock-CULL6EoY.js";import"./ToolbarRootContext-Cvb1KjoM.js";import"./PreviewCardPopup-BIFWVAds.js";import"./use-group-length-Ded0gxNf.js";import"./thumbs-up-3uzwwqXq.js";import"./ban-DlC4yjR2.js";import"./index-B8k91cqS.js";import"./Indicator-C-qM3-py.js";import"./Button-Caiqi9EH.js";import"./loader-circle-DKYHTCU-.js";import"./index-BQtWxsvZ.js";import"./helpers-CN2xzshZ.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Cb3Ecs6m.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-RCwQINwF.js";import"./scale-C2zXHeeu.js";import"./flask-conical-BMm1dZxa.js";import"./square-pen-EKU-VceN.js";import"./index-Cpbyxjw5.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
