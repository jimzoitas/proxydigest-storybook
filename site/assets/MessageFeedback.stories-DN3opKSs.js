import{r as v,j as r}from"./iframe-CS3kSfm4.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-DCWVMWAS.js";import{B}from"./button-572wl7JW.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-BFJTf2Bm.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-DjxT0MB6.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-1ho5yMNS.js";import"./dialog-wcvGWEXD.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DSDm9C3O.js";import"./overlay-events-CSO3FRi6.js";import"./as-child-button-D7qoyL_c.js";import"./AlertDialogTrigger-B5xFLQyl.js";import"./DialogTrigger-DRgD48GP.js";import"./useIsoLayoutEffect-BxyFeXel.js";import"./useRenderElement-9gsvmruX.js";import"./useOpenInteractionType-BLvY8nYy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-Ctqf9_Zz.js";import"./useOnMount-CxZ_zbKU.js";import"./useAnimationFrame-D2iwu7vL.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-ptmNBKyU.js";import"./index-9EZoFpgR.js";import"./index-_S8MUjfu.js";import"./reason-parts-BmLHy4pd.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Dnk8TNoh.js";import"./with-selector-BPtE8txf.js";import"./useValueAsRef-D4chax2g.js";import"./FloatingRootStore-Cig8HuzD.js";import"./useOpenChangeComplete-XPl8W6Kt.js";import"./useTransitionStatus--zUaM00B.js";import"./useValueChanged-ebpmlmrM.js";import"./store-CoeZZcVH.js";import"./useButton-YFNugRXZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-GI3z-vzD.js";import"./composite-DrRmP47D.js";import"./inertValue-D5e2zPU-.js";import"./usePopupHandleStore-C1p3y1cE.js";import"./DialogRoot-BAen4HNp.js";import"./x-UEjtzJwO.js";import"./createLucideIcon-BkL0hUNu.js";import"./popover-zfksCVww.js";import"./overlay-anchored-DyyWbOPv.js";import"./numeric-defaults-Vreoz46H.js";import"./slot-Cd-cLtZu.js";import"./useRender-Dq9xfSSj.js";import"./TooltipProvider-CS-3e1d1.js";import"./safePolygon-Ckjulq_G.js";import"./useFocus-DNougcQA.js";import"./FloatingPortalLite-sjtz-LV5.js";import"./usePositioner-CwHUaWLd.js";import"./DirectionContext-D40uWz50.js";import"./PopoverPopup-B3OteTKc.js";import"./useTriggerFocusGuards-CL0daRWy.js";import"./useTriggerSwitchTransition-BncI4-2Q.js";import"./useAnchoredPopupScrollLock-blMh5-qA.js";import"./ToolbarRootContext-Ccjs9Nvu.js";import"./PreviewCardPopup-COWpZ-IT.js";import"./use-group-length-C4yz3Iw7.js";import"./thumbs-up-BktT_MQu.js";import"./ban-vr00zG9s.js";import"./index-B8k91cqS.js";import"./Indicator-DMOXg5Ym.js";import"./Button-BPazXtge.js";import"./loader-circle-7Xl2bO6j.js";import"./index-BQtWxsvZ.js";import"./helpers-B4gQllQ3.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-hYHc9sLd.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Cb6Yzm37.js";import"./scale-CqkCsZ7i.js";import"./flask-conical-97vM6iwh.js";import"./square-pen-JLKd5D-8.js";import"./index-DKc76t-G.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
