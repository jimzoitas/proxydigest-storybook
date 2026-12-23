import{r as v,j as r}from"./iframe-jAnSH5Tf.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-Y2GD3ctI.js";import{B}from"./button-BbXyWn5t.js";import{W as c,u as w,a as R,z as h,A as y,B as S,C as E}from"./store-rT1JiBCC.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-BFz6iui9.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-C3gG6PGT.js";import"./dialog-Bc3q4EkC.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-kHWJEQS9.js";import"./overlay-events-ssp0k-1J.js";import"./as-child-button-DdlOHdew.js";import"./AlertDialogTrigger-BHGksX6N.js";import"./DialogTrigger-BoKz-Xza.js";import"./useIsoLayoutEffect-BVITKmmJ.js";import"./useRenderElement-C_ZqbgEi.js";import"./useOpenInteractionType-DmKt18za.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DVg2hEoH.js";import"./useOnMount-CaB9gnqT.js";import"./useAnimationFrame-Bh7rBz5_.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DustbCZU.js";import"./index-DFHsCDem.js";import"./index-pMdUYN2d.js";import"./reason-parts-CvzF1FHO.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BzxFM3co.js";import"./with-selector--a_eMcZJ.js";import"./useValueAsRef-CcYcPtl7.js";import"./FloatingRootStore-DSW6EyrE.js";import"./useOpenChangeComplete-Cm9eEDbO.js";import"./useTransitionStatus-DT9pWVUa.js";import"./useValueChanged-BYPq1spK.js";import"./store-BVcPV4cH.js";import"./useButton-Dtjz8CUJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DYYp32w2.js";import"./composite-DrRmP47D.js";import"./inertValue-GhasL7wX.js";import"./usePopupHandleStore-BBsnSqf6.js";import"./DialogRoot-YYU5NKe_.js";import"./x-BhdnvFCB.js";import"./createLucideIcon-CJq1-JxC.js";import"./popover-DLrUP27F.js";import"./overlay-anchored-DNJoXeHa.js";import"./numeric-defaults-sbxQajHi.js";import"./slot-pWiYWIpm.js";import"./useRender-CqsDVz2V.js";import"./TooltipProvider-CwODjWWy.js";import"./safePolygon-Dy1I0ZPv.js";import"./useFocus-DZ0-eU7q.js";import"./FloatingPortalLite-DF3YPkwh.js";import"./usePositioner-BhgEs9Ja.js";import"./DirectionContext-BEZZvgrA.js";import"./PopoverPopup-_9mQYvxu.js";import"./useTriggerFocusGuards-D_eWzE8U.js";import"./useTriggerSwitchTransition-m8K7t8Wt.js";import"./useAnchoredPopupScrollLock-De_kNnqH.js";import"./ToolbarRootContext-DhkOXRoz.js";import"./PreviewCardPopup-BhCUojYS.js";import"./use-group-length-DRd9GZFl.js";import"./thumbs-up-BbEYHQ07.js";import"./ban-CXZPiXKZ.js";import"./index-B8k91cqS.js";import"./Indicator-B2-1odFf.js";import"./Button-KLXCKG0O.js";import"./loader-circle-6XmhMPw4.js";import"./index-BQtWxsvZ.js";import"./helpers-BJoq1X_n.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BD8Tyv4R.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-WrnDr5hD.js";import"./scale-zRxdTSsm.js";import"./flask-conical-BI-8WA66.js";import"./square-pen-RE8dfEOo.js";import"./index-CkdHeULT.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
