import{j as e,r as m}from"./iframe-B0U7VDM3.js";import{A as v,a as B,b as C}from"./ai-composer-BdeNlfIU.js";import{P as R,a as E,b as k}from"./prompt-input-DYNSpteF.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-B2NVxiWL.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BfRX_DOM.js";import"./indicator-pNDQPhYK.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DqX1GPOh.js";import"./useButton-C8kSGF5t.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-7LM6NWe1.js";import"./useRenderElement-B7KeiO5H.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BzIpY3eb.js";import"./createLucideIcon-Dl6ToLoB.js";import"./square-Be5Y7vxe.js";import"./arrow-up-BYm_SMxc.js";import"./select-Mb_8SnXz.js";/* empty css                    */import"./chevron-down-CES8LEqv.js";import"./floating-BNEmHnI0.js";import"./check-BYLPdD2K.js";import"./icon-CWxo2u2O.js";import"./SelectSeparator-UuDt6BS9.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DkNDQtVh.js";import"./reason-parts-B5D2EHzm.js";import"./FloatingRootStore-Cqtob5Eh.js";import"./useOpenChangeComplete-DYy7dPvv.js";import"./index-DwrNXSD_.js";import"./index-CODxXjWr.js";import"./useAnimationFrame-BxVclzRw.js";import"./useOnMount-DYhbhnNG.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CYLuF_4S.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-yIfbcfRr.js";import"./with-selector-BzXJIVck.js";import"./useTimeout-c9EwMmcQ.js";import"./useTransitionStatus-AapAxqlv.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Uq-dWIr6.js";import"./useValueAsRef-D7KRNm58.js";import"./useSetFieldFocused-7nc_2NUo.js";import"./useBaseUiId-CgR1faIP.js";import"./getPseudoElementBounds-0k9IIqsQ.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CGVyTQZE.js";import"./useOpenInteractionType-OLHVevLc.js";import"./useTypeahead-DxyFqxix.js";import"./inertValue-NFPePxha.js";import"./CompositeList-uqE8kar2.js";import"./useCompositeListItem-Wfsc2anJ.js";import"./usePositioner-D8meXAyN.js";import"./DirectionContext-B-33kExt.js";import"./useAnchoredPopupScrollLock-C1hNdZdG.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-C5uWBjTA.js";import"./composite-DrRmP47D.js";import"./CSPContext-COxgCKxy.js";import"./sparkles-lvYe7vov.js";import"./text-CqRqFdQC.js";import"./tooltip-CuD1TMhF.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-CT0WnOVp.js";import"./store-DpcLbiO-.js";import"./safePolygon-DhsLfB6Z.js";import"./useFocus-Dt-yo6ri.js";import"./usePopupHandleStore-D8cjlEEe.js";import"./FloatingPortalLite-7jnK36NE.js";import"./useRender-CXtNnCwu.js";import"./paperclip-CVvxtZ6w.js";import"./plus-BVHN-Yuo.js";import"./book-open-BuPp2nck.js";import"./book-BddE75NE.js";import"./textarea-CAPxX48t.js";import"./menu-parts-B6EstoLB.js";import"./chevron-right-D1fGhInv.js";import"./circle-X2sNnPvo.js";import"./MenuSubmenuTrigger-5XgHuVND.js";import"./useTriggerSwitchTransition-BYwE2rvf.js";import"./getHighlightReason-CI56ulaV.js";import"./Separator-BL1St-0m.js";import"./input-Ddcy4tCX.js";import"./Input-DEiA6Hef.js";import"./MenuList-Enq9huMf.js";import"./CompositeItem-BRlJm7L1.js";import"./useCompositeItem-DV5pO_1r.js";import"./useTriggerFocusGuards-BCikQVMW.js";import"./filter-DbIO0F2c.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-1eNP-zhx.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
