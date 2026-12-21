import{j as e,r as m}from"./iframe-Do6wR9px.js";import{A as v,a as B,b as C}from"./ai-composer-BIbFDEmV.js";import{P as R,a as E,b as k}from"./prompt-input-CVJz5UvU.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-u8zdaUgP.js";import"./preload-helper-PPVm8Dsz.js";import"./button--nhOQzV4.js";import"./indicator-Cn513_7w.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-CABJw-pM.js";import"./useButton-D1zZzXhi.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BlxX8FXE.js";import"./useRenderElement-DuwmxAOI.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B2FoTDQZ.js";import"./createLucideIcon-D9t0PjYw.js";import"./square-B_Qcg5Cc.js";import"./arrow-up-B_BD0Zhx.js";import"./select-CsRUeR3q.js";/* empty css                    */import"./chevron-down-CE6-yUrd.js";import"./floating-BNEmHnI0.js";import"./check-BAtlRCo1.js";import"./icon-_spe25pF.js";import"./SelectSeparator-DqjgYgii.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DAoZjNyV.js";import"./reason-parts-Cj-xqvic.js";import"./FloatingRootStore-BwTkfi12.js";import"./useOpenChangeComplete-D8yBsJiY.js";import"./index-5uq8aM0c.js";import"./index-CwveWABQ.js";import"./useAnimationFrame-C6dyqjbi.js";import"./useOnMount-C09pZT3V.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-C0jyCGU_.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DJA63h5F.js";import"./with-selector-DcOvkI7q.js";import"./useTimeout-DqwDp3JN.js";import"./useTransitionStatus-Bb1SU8Ep.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-u83PrBwA.js";import"./useValueAsRef-BtgWDiKF.js";import"./useSetFieldFocused-BhXbTbDz.js";import"./useBaseUiId-CvthjnWY.js";import"./getPseudoElementBounds-Ca3bThBo.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-klhZQKXS.js";import"./useOpenInteractionType-BfSMlkJk.js";import"./useTypeahead-g__T3K_N.js";import"./inertValue-DdZ7nkyu.js";import"./CompositeList-DPNNWsqS.js";import"./useCompositeListItem-DG8tJFke.js";import"./usePositioner-C4jytKRQ.js";import"./DirectionContext-CtASsVIb.js";import"./useAnchoredPopupScrollLock-CUbK0Z-v.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-9aRbrtte.js";import"./composite-DrRmP47D.js";import"./CSPContext-C6ZTjYFF.js";import"./sparkles-CdVYsB-C.js";import"./text-mBiKQTVi.js";import"./tooltip-BiaJ-mwM.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-BB1A1XrZ.js";import"./store-vwyBCppj.js";import"./safePolygon-DBsEEcPD.js";import"./useFocus-2db_ntNK.js";import"./usePopupHandleStore-BbUYRJWO.js";import"./FloatingPortalLite-Bs9zxX_7.js";import"./useRender-BJ-7AyyC.js";import"./paperclip-B1HWMlyH.js";import"./plus-BRBdRmW6.js";import"./book-open-BRi7FyIy.js";import"./book-BqWK8ZrF.js";import"./textarea-BVIXk6bD.js";import"./menu-parts-yenUtW88.js";import"./chevron-right-BItFcdK5.js";import"./circle-CwJ3Bhbq.js";import"./MenuSubmenuTrigger-QfkZDTmf.js";import"./useTriggerSwitchTransition-GBNm7M6c.js";import"./getHighlightReason-Dhtr28VR.js";import"./Separator-C709VBCd.js";import"./input-qhjKr7vj.js";import"./Input-1ycRmz-i.js";import"./MenuList-CttA-EF_.js";import"./CompositeItem-DXfKz00a.js";import"./useCompositeItem-DhjFI8zH.js";import"./useTriggerFocusGuards-CkcY15QX.js";import"./filter-OnNGd4M8.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-CBOi7lgA.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}};const Bt=["Playground","Waiting","Generating","HomeControls"];export{g as Generating,b as HomeControls,d as Playground,u as Waiting,Bt as __namedExportsOrder,ht as default};
