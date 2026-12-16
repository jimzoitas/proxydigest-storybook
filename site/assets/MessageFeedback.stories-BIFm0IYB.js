import{r as v,j as r}from"./iframe-LvhQ-Ljz.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-CvtQcZr5.js";import{B}from"./button-yun9_Yvu.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-DKsz3VoY.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-CcjeH7BT.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-ByR4Rsxh.js";import"./dialog-CFbKF6q4.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Dn7rHJ2l.js";import"./overlay-events-DVIPtNex.js";import"./as-child-button-C-kke3X6.js";import"./AlertDialogTrigger-Cl_YkP9v.js";import"./DialogTrigger-C8ldn9o6.js";import"./useIsoLayoutEffect-CdD0lDKr.js";import"./useRenderElement-DWUvH-Wq.js";import"./useOpenInteractionType-DZQsHJ1I.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-Csaq6gQA.js";import"./useOnMount-Dbjru2o-.js";import"./useAnimationFrame-Dxj_AVRJ.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-BamzmmU8.js";import"./index-BVSZ3BIk.js";import"./index-BmX17Zaj.js";import"./reason-parts-DjyAcbdF.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-s0iSb3EB.js";import"./with-selector-TaRwhdYY.js";import"./useValueAsRef-CkF8og6z.js";import"./FloatingRootStore-DjIRDxQS.js";import"./useOpenChangeComplete-33QetNxe.js";import"./useTransitionStatus-DXd6SBNQ.js";import"./useValueChanged-BBBvr8R_.js";import"./store-Cb8Jm9dM.js";import"./useButton-CdWcE-8X.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BjE6VLrH.js";import"./composite-DrRmP47D.js";import"./inertValue-CfV4F-mQ.js";import"./usePopupHandleStore-Bm8BgKB-.js";import"./DialogRoot-BZXhVX23.js";import"./x-flZ6eQvQ.js";import"./createLucideIcon-C_HGOirT.js";import"./popover-BJ9tWM0T.js";import"./overlay-anchored-Cr94Jp0Q.js";import"./numeric-defaults-Vreoz46H.js";import"./slot-Mi23Mh03.js";import"./useRender-DAlI6t-g.js";import"./TooltipProvider-D9Y8hDAG.js";import"./safePolygon-DF_QhJsj.js";import"./useFocus-DfnBcW_L.js";import"./FloatingPortalLite-CLX1gsVW.js";import"./usePositioner-BnvtDyD_.js";import"./DirectionContext-DLF9lphr.js";import"./PopoverPopup-B4mlPbeO.js";import"./useTriggerFocusGuards-BT9TwDJV.js";import"./useTriggerSwitchTransition-Bi_1jayG.js";import"./useAnchoredPopupScrollLock-BiT16Cwq.js";import"./ToolbarRootContext-ByS932Y6.js";import"./PreviewCardPopup-CzOTEyx-.js";import"./use-group-length-CD6lUEj-.js";import"./thumbs-up-Do7Q91Ua.js";import"./ban-CFXx_sMt.js";import"./index-B8k91cqS.js";import"./Indicator-CNLkJPXN.js";import"./Button-CX2AsAut.js";import"./loader-circle-HQOAWOwb.js";import"./index-BQtWxsvZ.js";import"./helpers-__Qb4Itl.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BZrVQfng.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-FyuAAj0Z.js";import"./scale-OY9EAXc0.js";import"./flask-conical-4G0be5yp.js";import"./square-pen-CEC5vFUC.js";import"./index-cp7TX12x.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
