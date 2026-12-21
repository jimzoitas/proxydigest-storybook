import{r as v,j as r}from"./iframe-Do6wR9px.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-BlH852X1.js";import{B}from"./button-DXfWx-YY.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-CwaFfoMF.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-zy0HaYlZ.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-C1Glrcjs.js";import"./dialog-DPVW2kDn.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-POpdUsYB.js";import"./overlay-events-B0Ip21jA.js";import"./as-child-button-ChKN7ypB.js";import"./AlertDialogTrigger-RFOqeBt3.js";import"./DialogTrigger-C8JRvFH4.js";import"./useIsoLayoutEffect-BlxX8FXE.js";import"./useRenderElement-DuwmxAOI.js";import"./useOpenInteractionType-BfSMlkJk.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DqwDp3JN.js";import"./useOnMount-C09pZT3V.js";import"./useAnimationFrame-C6dyqjbi.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-C0jyCGU_.js";import"./index-5uq8aM0c.js";import"./index-CwveWABQ.js";import"./reason-parts-Cj-xqvic.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DJA63h5F.js";import"./with-selector-DcOvkI7q.js";import"./useValueAsRef-BtgWDiKF.js";import"./FloatingRootStore-BwTkfi12.js";import"./useOpenChangeComplete-D8yBsJiY.js";import"./useTransitionStatus-Bb1SU8Ep.js";import"./useValueChanged-klhZQKXS.js";import"./store-vwyBCppj.js";import"./useButton-D1zZzXhi.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CvthjnWY.js";import"./composite-DrRmP47D.js";import"./inertValue-DdZ7nkyu.js";import"./usePopupHandleStore-BbUYRJWO.js";import"./DialogRoot-CDRpxZp2.js";import"./x-DuXyqQvU.js";import"./createLucideIcon-D9t0PjYw.js";import"./popover-CrG8hWAz.js";import"./overlay-anchored-Cg1x-CFE.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-BGq2uubj.js";import"./useRender-BJ-7AyyC.js";import"./TooltipProvider-BB1A1XrZ.js";import"./safePolygon-DBsEEcPD.js";import"./useFocus-2db_ntNK.js";import"./FloatingPortalLite-Bs9zxX_7.js";import"./usePositioner-C4jytKRQ.js";import"./DirectionContext-CtASsVIb.js";import"./PopoverPopup-BxOJDVkE.js";import"./useTriggerFocusGuards-CkcY15QX.js";import"./useTriggerSwitchTransition-GBNm7M6c.js";import"./useAnchoredPopupScrollLock-CUbK0Z-v.js";import"./ToolbarRootContext-9aRbrtte.js";import"./PreviewCardPopup-DSGBYY5n.js";import"./use-group-length-9_XhDpVK.js";import"./thumbs-up-CrRjSpag.js";import"./ban-4yGvWFqa.js";import"./index-B8k91cqS.js";import"./Indicator-CuDdeidz.js";import"./Button-CABJw-pM.js";import"./loader-circle-B2FoTDQZ.js";import"./index-BQtWxsvZ.js";import"./helpers-CukKDcj5.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Dh9yCMjs.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CFWbAePx.js";import"./scale-D5c5mQ0l.js";import"./flask-conical-CiygQQz9.js";import"./square-pen-CxWbHV6C.js";import"./index-Ch79dLN8.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
