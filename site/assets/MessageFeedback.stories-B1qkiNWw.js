import{r as v,j as r}from"./iframe-DHcDB0YW.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-SchrX6if.js";import{B}from"./button-BeaJcWfC.js";import{W as c,u as w,a as R,z as h,A as y,B as S,C as E}from"./store-Cn53_ju6.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-C-x18lTT.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-DuM-6lUK.js";import"./dialog-BcrnwxJK.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Bfz54n2L.js";import"./overlay-events-CRTom4RS.js";import"./as-child-button-pBVSx_ve.js";import"./AlertDialogTrigger-BFrYz_a5.js";import"./DialogTrigger-BpaTwKnj.js";import"./useIsoLayoutEffect-BXm1TZes.js";import"./useRenderElement-DOmKKNlb.js";import"./useOpenInteractionType-CJJwLZKo.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-2Sep51aK.js";import"./useOnMount-q0Dh6xEj.js";import"./useAnimationFrame-C13GG-rO.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-Dguh_e7i.js";import"./index-B1RUuqpb.js";import"./index-B82iKqUg.js";import"./reason-parts-CyKaMdPu.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-D9xBgxJh.js";import"./with-selector-BcMimMEQ.js";import"./useValueAsRef-DHE9X3Xf.js";import"./FloatingRootStore-BjwuT0jR.js";import"./useOpenChangeComplete-CTUAqlry.js";import"./useTransitionStatus-MXwWujfm.js";import"./useValueChanged-B_pZsCdI.js";import"./store-_iBGVssZ.js";import"./useButton-DWp3Zw9Y.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CYJ716ff.js";import"./composite-DrRmP47D.js";import"./inertValue-jxQrE7sd.js";import"./usePopupHandleStore-CK9vS8iT.js";import"./DialogRoot-CGJr9O4w.js";import"./x-x8CSuHN5.js";import"./createLucideIcon-BasMycqt.js";import"./popover-D7VYTBT7.js";import"./overlay-anchored-DriC98L4.js";import"./numeric-defaults-Da8AK_45.js";import"./slot-DIzRze-N.js";import"./useRender-BJlFxVMz.js";import"./TooltipProvider-B_4WuIfs.js";import"./safePolygon-CP21T9_l.js";import"./useFocus-B2wLFbtG.js";import"./FloatingPortalLite-Ia80SNuw.js";import"./usePositioner-Dr3xMYiN.js";import"./DirectionContext-BsA0zXUG.js";import"./PopoverPopup-DzxPUOg5.js";import"./useTriggerFocusGuards-DRhJBKhk.js";import"./useTriggerSwitchTransition-Dgyup_1x.js";import"./useAnchoredPopupScrollLock-BvRxezh5.js";import"./ToolbarRootContext-Dv4ELNbK.js";import"./PreviewCardPopup-DUYPJ5P3.js";import"./use-group-length-DCUk0c6C.js";import"./thumbs-up-BHSEW73d.js";import"./ban-FTqAa5eK.js";import"./index-B8k91cqS.js";import"./Indicator-COj-y7mj.js";import"./Button-Cwj-dxue.js";import"./loader-circle-fsYxXQ4K.js";import"./index-BQtWxsvZ.js";import"./helpers-rFIqqTZp.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DK5f36V0.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-C0wMSbE3.js";import"./scale-BtY8ukaf.js";import"./flask-conical-GHgPTlsn.js";import"./square-pen-AgdKtkGb.js";import"./index-DXKuuKRR.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
