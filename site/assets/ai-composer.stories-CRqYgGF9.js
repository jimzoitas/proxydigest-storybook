import{j as e,r as m}from"./iframe-BEV99J4v.js";import{A as v,a as B,b as C}from"./ai-composer-8wKmND64.js";import{P as R,a as E,b as k}from"./prompt-input-DYO8GM4G.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-CQ5q4nu_.js";import"./preload-helper-PPVm8Dsz.js";import"./button-D7QDdDrx.js";import"./indicator-D68EOK2W.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-CivRYL_h.js";import"./useButton-D1fECkXq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BWe8hBau.js";import"./useRenderElement-Be_yXVG8.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BrCIvTd5.js";import"./createLucideIcon-QzCWdexp.js";import"./square-BVXNCp5c.js";import"./arrow-up-B_rTl-fF.js";import"./select-B9d-0SDE.js";/* empty css                    */import"./chevron-down-CRw8F3lt.js";import"./floating-BNEmHnI0.js";import"./check-CXdtwAyf.js";import"./icon-CMTdwqv3.js";import"./SelectSeparator-CmOENcnZ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-gwjVSQqH.js";import"./reason-parts-Ce9NYsGn.js";import"./FloatingRootStore-I3Lwb8Oo.js";import"./useOpenChangeComplete-Dlou8MnR.js";import"./index-hjlM5taA.js";import"./index-DBGqb66k.js";import"./useAnimationFrame-oxo6o4pR.js";import"./useOnMount-C2YY0QZ-.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DUyLkQic.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DHm0A_DX.js";import"./with-selector-BzCzTQfG.js";import"./useTimeout-D2ONoCO9.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DOmbJiKg.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DB9CvJjX.js";import"./useValueAsRef-DL8V_dig.js";import"./useSetFieldFocused-mvFcTfYD.js";import"./useBaseUiId-DyqorJSx.js";import"./getPseudoElementBounds-cFz6xPTr.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-oxRkNTMh.js";import"./useOpenInteractionType-srZaoaO_.js";import"./useTypeahead-Cspjl3Fv.js";import"./inertValue-OsdDr5n9.js";import"./CompositeList-CZovprCc.js";import"./useCompositeListItem-B6PVcBfB.js";import"./usePositioner-DoUw1g4z.js";import"./DirectionContext-CHnL6KHd.js";import"./useAnchoredPopupScrollLock-BhEK8slF.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CiUPw3Ca.js";import"./composite-DrRmP47D.js";import"./CSPContext-n47nexwW.js";import"./sparkles-B_iP78po.js";import"./text-Dv8njgN6.js";import"./useRender-DFqHCebk.js";import"./paperclip-DuX_kNPE.js";import"./plus-CUkoIhWx.js";import"./book-open-CGNqQZ8w.js";import"./book-CJMQ34fD.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-pgEPbRXS.js";import"./TooltipProvider-Dte2vWLA.js";import"./store-C7MASxrH.js";import"./safePolygon-nTAshRTs.js";import"./useFocus-D_wZtVeV.js";import"./usePopupHandleStore-DN2EFmyo.js";import"./FloatingPortalLite-479GUHgq.js";import"./textarea-CBuAZSka.js";import"./menu-parts-DVFKmt_M.js";import"./chevron-right-C44ei2ot.js";import"./circle-B38xc1tp.js";import"./MenuSubmenuTrigger-BdqCO_3n.js";import"./useTriggerSwitchTransition-DXdyrfGg.js";import"./getHighlightReason-CUQPProP.js";import"./Separator-DVZwi8Vx.js";import"./input-8nCkp-7G.js";import"./Input-BPCLy_2t.js";import"./MenuList-CEjsa7ud.js";import"./CompositeItem-CpiTvMCM.js";import"./useCompositeItem-aoIT2RRw.js";import"./useTriggerFocusGuards-CpvDoxa5.js";import"./filter-D3gLnHvM.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-CGqnFCer.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    isSubmitting: true,
    fill: "gradient"
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    isPending: true
  }
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <HomeControlsExample />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const overlays = within(canvasElement.ownerDocument.body);
    const message = canvas.getByRole("textbox", {
      name: "Message"
    });
    const send = canvas.getByRole("button", {
      name: labels.send
    });
    await expect(send).toBeDisabled();
    await userEvent.type(message, "Draft a recipe");
    await expect(send).toBeEnabled();
    // Portable stories run without a rendered stylesheet in jsdom.
    if (canvasElement.ownerDocument.fonts) {
      await expect(getComputedStyle(send).backgroundImage).toContain("linear-gradient(");
    }
    await userEvent.click(canvas.getByRole("button", {
      name: "Attach files"
    }));
    await expect(await overlays.findByRole("menuitem", {
      name: "Upload a file"
    })).toBeVisible();
    await userEvent.keyboard("{Escape}");
    const select = canvas.getByRole("combobox", {
      name: "Select an agent"
    });
    await userEvent.click(select);
    await userEvent.click(await overlays.findByRole("option", {
      name: "Regulatory"
    }));
    await expect(select).toHaveTextContent("Regulatory");
    await expect(message).toHaveValue("Draft a recipe");
    await userEvent.click(send);
    const stop = await canvas.findByRole("button", {
      name: labels.stop
    });
    await expect(message).toHaveValue("");
    await userEvent.click(stop);
    await expect(canvas.getByRole("button", {
      name: labels.send
    })).toBeDisabled();
  }
}`,...b.parameters?.docs?.source}}};const Ct=["Playground","Waiting","Generating","HomeControls"];export{g as Generating,b as HomeControls,d as Playground,u as Waiting,Ct as __namedExportsOrder,Bt as default};
