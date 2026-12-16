import{j as e,r as m}from"./iframe-LvhQ-Ljz.js";import{A as v,a as B,b as C}from"./ai-composer-Dwlu_EEB.js";import{P as R,a as E,b as k}from"./prompt-input-BZ1dTGK0.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-He0MGYeZ.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DT34c1EV.js";import"./indicator-DCyqINGm.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-CX2AsAut.js";import"./useButton-CdWcE-8X.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CdD0lDKr.js";import"./useRenderElement-DWUvH-Wq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-HQOAWOwb.js";import"./createLucideIcon-C_HGOirT.js";import"./square-CyVDjS95.js";import"./arrow-up-DL-8Y7J0.js";import"./select-DtypR9ZW.js";/* empty css                    */import"./chevron-down-DnZEeDmU.js";import"./floating-BNEmHnI0.js";import"./check-CfCEo9-4.js";import"./icon-DpmfZnqn.js";import"./SelectSeparator-BOHuUz7A.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BIv37MY7.js";import"./reason-parts-DjyAcbdF.js";import"./FloatingRootStore-DjIRDxQS.js";import"./useOpenChangeComplete-33QetNxe.js";import"./index-BVSZ3BIk.js";import"./index-BmX17Zaj.js";import"./useAnimationFrame-Dxj_AVRJ.js";import"./useOnMount-Dbjru2o-.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BamzmmU8.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-s0iSb3EB.js";import"./with-selector-TaRwhdYY.js";import"./useTimeout-Csaq6gQA.js";import"./useTransitionStatus-DXd6SBNQ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BkIqgEsf.js";import"./useValueAsRef-CkF8og6z.js";import"./useSetFieldFocused-CRl26_sa.js";import"./useBaseUiId-BjE6VLrH.js";import"./getPseudoElementBounds-yM0inkJG.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BBBvr8R_.js";import"./useOpenInteractionType-DZQsHJ1I.js";import"./useTypeahead-DEeRWyoV.js";import"./inertValue-CfV4F-mQ.js";import"./CompositeList-Dm_fYSD7.js";import"./useCompositeListItem-wY00cq67.js";import"./usePositioner-BnvtDyD_.js";import"./DirectionContext-DLF9lphr.js";import"./useAnchoredPopupScrollLock-BiT16Cwq.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-ByS932Y6.js";import"./composite-DrRmP47D.js";import"./CSPContext-DxgGQ0gd.js";import"./sparkles-BXXHUm14.js";import"./text-BoCousis.js";import"./tooltip-C36Met26.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-D9Y8hDAG.js";import"./store-Cb8Jm9dM.js";import"./safePolygon-DF_QhJsj.js";import"./useFocus-DfnBcW_L.js";import"./usePopupHandleStore-Bm8BgKB-.js";import"./FloatingPortalLite-CLX1gsVW.js";import"./useRender-DAlI6t-g.js";import"./paperclip-ClOapa9D.js";import"./plus-DlKb0A96.js";import"./book-open-DfNDrYdP.js";import"./book-Dj8wxUj1.js";import"./textarea-CsJFFa9y.js";import"./menu-parts-CSchi2Gl.js";import"./chevron-right-f932QI8B.js";import"./circle-BWsFRpyC.js";import"./MenuSubmenuTrigger-BlVq8xwJ.js";import"./useTriggerSwitchTransition-Bi_1jayG.js";import"./getHighlightReason-dM-Xyz8R.js";import"./Separator-Ce-PYjg4.js";import"./input-CUc4A2g2.js";import"./Input-B0n6ugF_.js";import"./MenuList-DUtGEcF_.js";import"./CompositeItem-I-ZfeAY5.js";import"./useCompositeItem-DDJU5xcc.js";import"./useTriggerFocusGuards-BT9TwDJV.js";import"./filter-DEhL848n.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-C1KHh7hq.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
