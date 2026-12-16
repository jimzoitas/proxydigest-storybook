import{r as v,j as r}from"./iframe-DlB6GblJ.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-DJGa3r35.js";import{B}from"./button-CHQohrPH.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-TT_ztsjj.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-BW8gydYX.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-BEIJHXaF.js";import"./dialog-QWIPT52E.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DL04NK59.js";import"./overlay-events-DaIPRmOU.js";import"./as-child-button-DG8VMWaU.js";import"./AlertDialogTrigger-O2wfkvYK.js";import"./DialogTrigger-tuFCtDGl.js";import"./useIsoLayoutEffect-BOZQAQpi.js";import"./useRenderElement-rLyO6dM9.js";import"./useOpenInteractionType-CBXcEEIb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-J9gmerqb.js";import"./useOnMount-CODIq-rm.js";import"./useAnimationFrame-CSr8fnoP.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-atyLtf8t.js";import"./index-DN8APq1r.js";import"./index-Bf5mdbvN.js";import"./reason-parts-uYyVAdbw.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BMUF3hEd.js";import"./with-selector-DtubEn9l.js";import"./useValueAsRef-Cp7worCr.js";import"./FloatingRootStore-BgoMbhWp.js";import"./useOpenChangeComplete-BNtigkJ6.js";import"./useTransitionStatus-CkW-4sLP.js";import"./useValueChanged-P9jJU8A7.js";import"./store-BX83Sihh.js";import"./useButton-DF5-HS7a.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CSFPF_E-.js";import"./composite-DrRmP47D.js";import"./inertValue-DaRtnS2V.js";import"./usePopupHandleStore-Cr1NVTvl.js";import"./DialogRoot-C7_Ld1IG.js";import"./x-03v0PLKK.js";import"./createLucideIcon-DVgpt0Mg.js";import"./popover-CCU-7Nk-.js";import"./overlay-anchored-vLhPR2jc.js";import"./numeric-defaults-Vreoz46H.js";import"./slot-BT5ERSVQ.js";import"./useRender-BcbBdk8M.js";import"./TooltipProvider-B52GJitA.js";import"./safePolygon-Bdw1eiaw.js";import"./useFocus-BW7fKChS.js";import"./FloatingPortalLite-BM0T0yeP.js";import"./usePositioner-Bsy0NG-3.js";import"./DirectionContext-DFJTDGNd.js";import"./PopoverPopup-jpSY-IyV.js";import"./useTriggerFocusGuards-DzOyxdMj.js";import"./useTriggerSwitchTransition-C4TlcBw3.js";import"./useAnchoredPopupScrollLock-CeZrSzZJ.js";import"./ToolbarRootContext-Cux72Kkb.js";import"./PreviewCardPopup-vqjrjMGp.js";import"./use-group-length-BLjKgc-1.js";import"./thumbs-up-BKylYD98.js";import"./ban-rXZtL4ev.js";import"./index-B8k91cqS.js";import"./Indicator-CBoWNKYQ.js";import"./Button-Dd0f3bTV.js";import"./loader-circle-Bb2qm2LB.js";import"./index-BQtWxsvZ.js";import"./helpers-DmUZWR3P.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-XdFKN7gW.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DVM9A9-p.js";import"./scale-DJpKCqmd.js";import"./flask-conical-696lNHw6.js";import"./square-pen-BnsExjTd.js";import"./index-DJ1pcvSZ.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
