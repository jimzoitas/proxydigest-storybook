import{r as v,j as r}from"./iframe-DQPk_lkD.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-BXqU407C.js";import{B}from"./button-BtrIzyWx.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-CAy3Wcer.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-BXu7jMtD.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-C9IF2Wan.js";import"./dialog-D-1GYTF3.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CmvpA5h-.js";import"./overlay-events-pbEOfAz_.js";import"./as-child-button-DGl2fDNf.js";import"./AlertDialogTrigger-DJqY2sdN.js";import"./DialogTrigger-wylpLiXV.js";import"./useIsoLayoutEffect-DIDAU7Ts.js";import"./useRenderElement-LA8Pw3Xs.js";import"./useOpenInteractionType-YJ4Bdqcj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-D6J2Kv-f.js";import"./useOnMount-BQCHLa71.js";import"./useAnimationFrame-3xBXWaCo.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-BgyXzVt2.js";import"./index-cy-sKjrC.js";import"./index-4pwmwFHr.js";import"./reason-parts-t_QCZGwm.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-D1FLO4I3.js";import"./with-selector-DeDTDx8c.js";import"./useValueAsRef-CNGOocKC.js";import"./FloatingRootStore-CYlvn4sa.js";import"./useOpenChangeComplete-DwmugKcd.js";import"./useTransitionStatus-BOa8gnbI.js";import"./useValueChanged-yKvcCFmo.js";import"./store-C0S67cU4.js";import"./useButton-DNfRZ6wq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CVbxfn8b.js";import"./composite-DrRmP47D.js";import"./inertValue-BnkV9ata.js";import"./usePopupHandleStore-Y1AQbBU3.js";import"./DialogRoot-c_NSiDAC.js";import"./x-CumqCwEc.js";import"./createLucideIcon-DXBZklMx.js";import"./popover-BEi5_wjA.js";import"./overlay-anchored-DnNqJ3ea.js";import"./numeric-defaults-DQKumqOc.js";import"./slot-NfM7Djde.js";import"./useRender-BB06x5SA.js";import"./TooltipProvider-XMekdRk-.js";import"./safePolygon-C1pcy4JA.js";import"./useFocus-Bk5_4iTl.js";import"./FloatingPortalLite-CP_leSSQ.js";import"./usePositioner-5gk6vIUB.js";import"./DirectionContext-DcQ9o1pB.js";import"./PopoverPopup-a1T87aMd.js";import"./useTriggerFocusGuards-Bu7OX8Ns.js";import"./useTriggerSwitchTransition-C5jR4iK-.js";import"./useAnchoredPopupScrollLock-C5EqKB60.js";import"./ToolbarRootContext-DzQ0tNVe.js";import"./PreviewCardPopup-B2GDveZX.js";import"./use-group-length-CTj3D5Fx.js";import"./thumbs-up-BUf3Smit.js";import"./ban-Db4LFuP9.js";import"./index-B8k91cqS.js";import"./Indicator-BTEZpdJy.js";import"./Button-sr6J85jT.js";import"./loader-circle-CvPw6crc.js";import"./index-BQtWxsvZ.js";import"./helpers-CcY7rb2n.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-CF8jdrvS.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Bw8LGCVI.js";import"./scale-BSUNxP7q.js";import"./flask-conical-BHrb_JQD.js";import"./square-pen-BCixwTja.js";import"./index-ZQteEjbi.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
