import{r as v,j as r}from"./iframe-BhTdOXay.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-se5QWGq7.js";import{B}from"./button-DuGA3wcP.js";import{W as c,u as w,a as R,y as h,z as y,A as S,B as E}from"./store-3CJ6ggTX.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-DG9C2VK8.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-DwrypeS6.js";import"./dialog-2BQs3AND.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-C3NzObkL.js";import"./overlay-events-DrIHnH8Q.js";import"./as-child-button-C44jYA9O.js";import"./AlertDialogTrigger-1ACQYfu4.js";import"./DialogTrigger-B-H74ObW.js";import"./useIsoLayoutEffect-C9zIA7pC.js";import"./useRenderElement-Bt62cZ9x.js";import"./useOpenInteractionType-DDMTQ3rG.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-Z6fnq025.js";import"./useOnMount-DhxQIUvQ.js";import"./useAnimationFrame-Pw_rBXOU.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-Cw2VHcQt.js";import"./index-DzfwPJdV.js";import"./index-CMlDtfUH.js";import"./reason-parts-C80QYobX.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BVEqcn9x.js";import"./with-selector-DG45o2oZ.js";import"./useValueAsRef-CdE3VXAA.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-Ck48OMQw.js";import"./useOpenChangeComplete-BRYPtP3k.js";import"./useTransitionStatus-DYy0cioq.js";import"./useValueChanged-DSZJ1gQS.js";import"./store-CNSgobkO.js";import"./useButton-Ca47kTRb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-EgZJ7mry.js";import"./composite-DrRmP47D.js";import"./inertValue-DlDoBd2B.js";import"./usePopupHandleStore-CSpJo-8r.js";import"./DialogRoot-CMOrlok-.js";import"./x-CWHlucSh.js";import"./createLucideIcon-CNLlmQGS.js";import"./popover-CrMZHyuJ.js";import"./overlay-anchored-CtUdkUUv.js";import"./numeric-defaults-ob1_9KxY.js";import"./slot-Gb0_Ysq7.js";import"./useRender-DPFrHNgR.js";import"./TooltipProvider-DQ-pHRUR.js";import"./safePolygon-2Cu5j1ul.js";import"./useFocus-C9mmEl9c.js";import"./FloatingPortalLite-DuWOgxci.js";import"./usePositioner-1uiI30TG.js";import"./DirectionContext-D4PhCBTN.js";import"./PopoverPopup-B8XpuQnB.js";import"./useTriggerFocusGuards-DGynlWKy.js";import"./useTriggerSwitchTransition-CHiA9Y2f.js";import"./useAnchoredPopupScrollLock-CoKh4zCa.js";import"./ToolbarRootContext-CQSg6Siy.js";import"./PreviewCardPopup-QVdFsUyU.js";import"./use-group-length-yAXaiClf.js";import"./thumbs-up-D_uqNtcd.js";import"./ban-DEK4rn82.js";import"./index-B8k91cqS.js";import"./Indicator-l3FsVQrG.js";import"./Button-DBTuoguq.js";import"./loader-circle-D6PdVabT.js";import"./index-BQtWxsvZ.js";import"./helpers-uCfKW-4t.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-59An8eav.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-tFrFw8pu.js";import"./scale-B1HKOCUy.js";import"./flask-conical-DpaahHPn.js";import"./square-pen-BdlfcIiU.js";import"./index-DtIZr7QH.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...s.parameters?.docs?.description}}};const dt=["Playground","PositiveSelection","NegativeSelection","Pending","RegulatoryReasons","AnatomySelected"];export{s as AnatomySelected,d as NegativeSelection,l as Pending,p as Playground,m as PositiveSelection,u as RegulatoryReasons,dt as __namedExportsOrder,mt as default};
