import{r as v,j as r}from"./iframe-D0h-Lk4s.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-Jmj-Bqpb.js";import{B}from"./button-SXO08Nr4.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-CwoK7Ykz.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-BSqgxuPW.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-qTHOj2xa.js";import"./dialog-PTkvJjtd.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-C2tf8kxc.js";import"./overlay-events-DVMEKQjZ.js";import"./as-child-button-b8FspopS.js";import"./AlertDialogTrigger-DKH8CCWY.js";import"./DialogTrigger-D2Gr7WRd.js";import"./useIsoLayoutEffect-WUPvh0Ph.js";import"./useRenderElement-CcssmKdt.js";import"./useOpenInteractionType-DPwnFgdW.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-Btor2Azf.js";import"./useOnMount-BICXmG-Z.js";import"./useAnimationFrame-BPp2FDYA.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CEKYNXJ3.js";import"./index-DlAkHyxs.js";import"./index-D6OWfgnc.js";import"./reason-parts-B6BVsKkQ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-jyNHmt4r.js";import"./with-selector-DVTwv6Yk.js";import"./useValueAsRef-Bo2we98T.js";import"./FloatingRootStore-D3-k7Ed0.js";import"./useOpenChangeComplete-C_u2f84C.js";import"./useTransitionStatus-5hb4MVmn.js";import"./useValueChanged-BNMBYvk0.js";import"./store-DhY9eeRQ.js";import"./useButton-aMJKXEgi.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DrfP4AgD.js";import"./composite-DrRmP47D.js";import"./inertValue-duMP58Pc.js";import"./usePopupHandleStore-DvnCoRJv.js";import"./DialogRoot-BVndy98X.js";import"./x-BLRW8XXn.js";import"./createLucideIcon-DEfDk85x.js";import"./popover-BIHagMIt.js";import"./overlay-anchored-_Nnfu-ji.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-C2LRPJ_v.js";import"./useRender-DRV-Zd3B.js";import"./TooltipProvider-DIvrmUf8.js";import"./safePolygon-D1IEBWj7.js";import"./useFocus-B7bu8aLY.js";import"./FloatingPortalLite-Dhbe8HFg.js";import"./usePositioner-AqT4RiOE.js";import"./DirectionContext-BnhcD8W2.js";import"./PopoverPopup-Bv70Fa-M.js";import"./useTriggerFocusGuards-BG9-8u41.js";import"./useTriggerSwitchTransition-dhvpGgup.js";import"./useAnchoredPopupScrollLock-CcFKzSIT.js";import"./ToolbarRootContext-BbCPFjgj.js";import"./PreviewCardPopup-_JhVOc5n.js";import"./use-group-length-D31aKM1A.js";import"./thumbs-up-Cya6kshp.js";import"./ban-BnlMXw5I.js";import"./index-B8k91cqS.js";import"./Indicator-BkUOdBAY.js";import"./Button-DKkDet09.js";import"./loader-circle-CAd1VABf.js";import"./index-BQtWxsvZ.js";import"./helpers-DeSYDEGT.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BK0KtcF8.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-VtlD8d_K.js";import"./scale-YsyPOciC.js";import"./flask-conical-Dd-jJD2x.js";import"./square-pen-DiXUZx9C.js";import"./index-DnccDrd1.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
