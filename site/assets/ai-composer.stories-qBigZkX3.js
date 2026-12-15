import{j as e,r as m}from"./iframe-Cld12ChX.js";import{A as v,a as B,b as C}from"./ai-composer-CluTewqY.js";import{P as R,a as E,b as k}from"./prompt-input-BYLC4ya4.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-Z7_kJCCj.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BwAwrJaq.js";import"./indicator-BTe6p0VN.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-C-eGulrZ.js";import"./useButton-VEsODvxV.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-eNE6ThSY.js";import"./useRenderElement-CA0pG72-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-XTfbM9Ix.js";import"./createLucideIcon-ChrHQaGe.js";import"./square-DMqsvV0v.js";import"./arrow-up-DCd8IVjm.js";import"./select-RFRjZsBH.js";/* empty css                    */import"./chevron-down-Z9r7I_CX.js";import"./floating-BNEmHnI0.js";import"./check-OWeWabbt.js";import"./icon-HeBdruAj.js";import"./SelectSeparator-Dg8G2edx.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BsC9TaaZ.js";import"./reason-parts-0aWmHeVY.js";import"./FloatingRootStore-BTuKOXGQ.js";import"./useOpenChangeComplete-D9YItNp8.js";import"./index-CTIHwEJZ.js";import"./index-xXXtggAi.js";import"./useAnimationFrame-B8bjdPx4.js";import"./useOnMount-C008nIH9.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-FdTYNa1-.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BesMRCxc.js";import"./with-selector-HdoWamaY.js";import"./useTimeout-Bh7zSkQk.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-B5qULjK_.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CMwMkUOg.js";import"./useValueAsRef-DEt09udl.js";import"./useSetFieldFocused-izFj-wcS.js";import"./useBaseUiId-DduRU168.js";import"./getPseudoElementBounds-C4KjCCuE.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-C8B-Glfo.js";import"./useOpenInteractionType-ClBDmOPK.js";import"./useTypeahead-BzjgQbmQ.js";import"./inertValue-DRFX7EUF.js";import"./CompositeList-C0Uj_fel.js";import"./useCompositeListItem-ar4PHvXG.js";import"./usePositioner-DH2etGhW.js";import"./DirectionContext-SVD5npQi.js";import"./useAnchoredPopupScrollLock-Cap4zIaJ.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CrTcDCIP.js";import"./composite-DrRmP47D.js";import"./CSPContext-BnrEz3-7.js";import"./sparkles-ScCz3R0U.js";import"./text-VW9CaUNC.js";import"./useRender-C1ARz6q1.js";import"./paperclip-DYwnW7yc.js";import"./plus-CjcXZ7oC.js";import"./book-open-DEUxQMVv.js";import"./book-BNavgrER.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-DRmOoC6P.js";import"./TooltipProvider-sRBsvznR.js";import"./store-DcQ0zbxC.js";import"./safePolygon-BR2RNxO8.js";import"./useFocus-D0_fBjL2.js";import"./usePopupHandleStore-DIgwCRXp.js";import"./FloatingPortalLite-DvhTN7d6.js";import"./textarea-3xlQpVOy.js";import"./menu-parts-ygafZN8I.js";import"./chevron-right-CXRBAX9k.js";import"./circle-XINR5wNH.js";import"./MenuSubmenuTrigger-CpKbwPtV.js";import"./useTriggerSwitchTransition-CBjluOkb.js";import"./getHighlightReason-K_VyBFrI.js";import"./Separator-BSPWjaTK.js";import"./input-DXFcQ33H.js";import"./Input-CvXmFGf3.js";import"./MenuList-CcRTwqY8.js";import"./CompositeItem-iaWIK4dX.js";import"./useCompositeItem-Dk86179k.js";import"./useTriggerFocusGuards-CbNBaHob.js";import"./filter-BHX7zEAu.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation--ipG8LQp.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
