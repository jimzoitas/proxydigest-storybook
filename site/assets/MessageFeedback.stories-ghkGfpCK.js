import{r as v,j as r}from"./iframe-BYpAoB9D.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-BXdT98O4.js";import{B}from"./button-DvWhLTwo.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-Bhfvnswj.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-sSirvnYW.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-Dew6eCTB.js";import"./dialog-DCF4Py9n.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-bXJQ1q6y.js";import"./overlay-events-CvKlJ7Ym.js";import"./as-child-button-Dk8pkd2q.js";import"./AlertDialogTrigger-IsZG1gPs.js";import"./DialogTrigger-CA-jMCqm.js";import"./useIsoLayoutEffect-BgAPoJvs.js";import"./useRenderElement-GpeqIV8F.js";import"./useOpenInteractionType-CC_KUCIM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BPuS_Jw8.js";import"./useOnMount-D-0M1rid.js";import"./useAnimationFrame-DNqlo5CN.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-mhlZQ2k5.js";import"./index-D8IHKqZS.js";import"./index-B6Y45I1G.js";import"./reason-parts-Bh8lrvnU.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BrWcsBHw.js";import"./with-selector-DDN2ZIsQ.js";import"./useValueAsRef-DIUZOM9e.js";import"./FloatingRootStore-B9jB5erW.js";import"./useOpenChangeComplete-D6qufJF8.js";import"./useTransitionStatus-DDpov-BE.js";import"./useValueChanged-BiZbaImI.js";import"./store-BNlEwhbk.js";import"./useButton-CHKdSRLE.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BGvFe0E5.js";import"./composite-DrRmP47D.js";import"./inertValue-BaW1TAh7.js";import"./usePopupHandleStore-DvPPeho2.js";import"./DialogRoot-Ct4_5hJ9.js";import"./x-oyyJF-lw.js";import"./createLucideIcon-CMvDxk2H.js";import"./popover-CFm8u9NX.js";import"./overlay-anchored-DrdENzYl.js";import"./numeric-defaults-DSEJjs7i.js";import"./slot-xtass3z_.js";import"./useRender-Dd6tTl_H.js";import"./TooltipProvider-D24wITvS.js";import"./safePolygon-De41rPVJ.js";import"./useFocus-CiAX7x6t.js";import"./FloatingPortalLite-Dgffz7TE.js";import"./usePositioner-BWLEuXhN.js";import"./DirectionContext-Bt79W3cO.js";import"./PopoverPopup-CaTpeImv.js";import"./useTriggerFocusGuards-CUPmmxSq.js";import"./useTriggerSwitchTransition-CUk6wegO.js";import"./useAnchoredPopupScrollLock-DRYgCJiO.js";import"./ToolbarRootContext-LhSaLax2.js";import"./PreviewCardPopup-DxFQ_5QA.js";import"./use-group-length--0HPIOMn.js";import"./thumbs-up-BZplBn9A.js";import"./ban-DY1Tp4qx.js";import"./index-B8k91cqS.js";import"./Indicator-BG2AWeiQ.js";import"./Button-DcBo1mpd.js";import"./loader-circle-BQdQ5Qnc.js";import"./index-BQtWxsvZ.js";import"./helpers-C37Ahw5A.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BJ12adQ0.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CH9Kg3zV.js";import"./scale-D1O0Q91I.js";import"./flask-conical-Gd3yb2Sl.js";import"./square-pen-Bsbo1Gy1.js";import"./index-CXU5ZYmm.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
