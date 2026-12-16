import{r as v,j as r}from"./iframe-DB1jACKI.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-DnULnHCP.js";import{B}from"./button-C-6csnwt.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-DA4Y6qsk.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-Ox3ok9y3.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-C6fwUzuD.js";import"./dialog-CnIGj0oJ.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DdGXg-3n.js";import"./overlay-events-UTKjizEs.js";import"./as-child-button-BxNWjRBz.js";import"./AlertDialogTrigger-Dk0Jtft6.js";import"./DialogTrigger-D2ZlI6Vt.js";import"./useIsoLayoutEffect-BIdXnrGE.js";import"./useRenderElement-DV94N1za.js";import"./useOpenInteractionType-B7wjIgOy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DjbdSKQy.js";import"./useOnMount-DIdLK7j7.js";import"./useAnimationFrame-B6p2IlV2.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DTIa0gq2.js";import"./index-CF6P66qM.js";import"./index-DLJds-SL.js";import"./reason-parts-BbrdaB8F.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DgYh1FnP.js";import"./with-selector-1JxoSEai.js";import"./useValueAsRef-D4Drpnuv.js";import"./FloatingRootStore--LUGtixD.js";import"./useOpenChangeComplete-DBrFdafb.js";import"./useTransitionStatus-6_pzLKnk.js";import"./useValueChanged-BT2uoDCM.js";import"./store-Ba86JWYk.js";import"./useButton-C2xU1xaP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BW76iwe0.js";import"./composite-DrRmP47D.js";import"./inertValue-CgeSZgmF.js";import"./usePopupHandleStore-CtSwnvcY.js";import"./DialogRoot-CgkDR7px.js";import"./x-DwR_BooL.js";import"./createLucideIcon-BELevFOz.js";import"./popover-BpB_EHTv.js";import"./overlay-anchored-XMyps_Cs.js";import"./numeric-defaults-DSEJjs7i.js";import"./slot-DdlWe0cK.js";import"./useRender-GUUkZQ3s.js";import"./TooltipProvider-DC4UeEgD.js";import"./safePolygon-DhY_Tslt.js";import"./useFocus-Da26qj62.js";import"./FloatingPortalLite-Do-gFEHF.js";import"./usePositioner-DcLHBHIU.js";import"./DirectionContext-DcGCmC4x.js";import"./PopoverPopup-r1zfY2vQ.js";import"./useTriggerFocusGuards-WfbwHaSC.js";import"./useTriggerSwitchTransition-lWDHRYN0.js";import"./useAnchoredPopupScrollLock-BB6HQXH_.js";import"./ToolbarRootContext-DvCpgLsn.js";import"./PreviewCardPopup-CsrzCPI2.js";import"./use-group-length-wGsaeLiF.js";import"./thumbs-up-D68AgZvH.js";import"./ban-B1zKiQmi.js";import"./index-B8k91cqS.js";import"./Indicator-B27i-g5H.js";import"./Button-3RtCF4GW.js";import"./loader-circle-Oj-lvnsK.js";import"./index-BQtWxsvZ.js";import"./helpers-BajpFFv9.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DXamingg.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DMBjiea2.js";import"./scale-4uqQwekD.js";import"./flask-conical-DU_9YnUR.js";import"./square-pen-BpqWaOj_.js";import"./index-Db52X45j.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
