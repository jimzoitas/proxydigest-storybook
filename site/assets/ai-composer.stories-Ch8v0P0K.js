import{j as e,r as m}from"./iframe-BrubTaL8.js";import{A as v,a as B,b as C}from"./ai-composer-Dht84Yev.js";import{P as R,a as E,b as k}from"./prompt-input-Ye28ZhnD.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-CvIuXxx9.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BRHLBiQR.js";import"./indicator-CjNucor1.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-0Z12Q3xW.js";import"./useButton-BaD7nFHk.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BNl-ed6I.js";import"./useRenderElement-CeePj39s.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DLgwbxwD.js";import"./createLucideIcon-Bu2x5cpl.js";import"./square-CRk3JqxJ.js";import"./arrow-up-DfQIEw3s.js";import"./select-DHGUsxCl.js";/* empty css                    */import"./chevron-down-Dddocy1H.js";import"./floating-BNEmHnI0.js";import"./check-DMny3qXd.js";import"./icon-DSs6EjMY.js";import"./SelectSeparator-BiicpZFc.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-Dd61IsTV.js";import"./reason-parts-C9jRm6d3.js";import"./FloatingRootStore-BbG_-Eiv.js";import"./useOpenChangeComplete-BFw_zrFx.js";import"./index-BYOGT22U.js";import"./index-B7xg0Png.js";import"./useAnimationFrame-Jz9wGPNK.js";import"./useOnMount-Btkzxq5S.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Ps-UWKrB.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B9rFqith.js";import"./with-selector-DFqxk3FR.js";import"./useTimeout-DuJySYIr.js";import"./useTransitionStatus-DEyCjyk1.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Djm1dHNd.js";import"./useValueAsRef-DbIyIU0g.js";import"./useSetFieldFocused-DKi_v96G.js";import"./useBaseUiId-HimflKzK.js";import"./getPseudoElementBounds-D0mm8hGs.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BddzW3hZ.js";import"./useOpenInteractionType-D6RuaDa9.js";import"./useTypeahead-CUsXm0yg.js";import"./inertValue-CUrIKAU6.js";import"./CompositeList-Cc7TE_52.js";import"./useCompositeListItem-DBP0bstR.js";import"./usePositioner-CDWxFGvk.js";import"./DirectionContext-Bz-5iaJO.js";import"./useAnchoredPopupScrollLock-DeJc0s-Y.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-Crlr-Vub.js";import"./composite-DrRmP47D.js";import"./CSPContext-DhNMydpf.js";import"./sparkles-CBP4C_ri.js";import"./text-CXXyA4Sd.js";import"./tooltip-DxMMw5TL.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-91QuEQOr.js";import"./store-DaWY83ZS.js";import"./safePolygon-kry6DhSZ.js";import"./useFocus-DePNnZcw.js";import"./usePopupHandleStore-B_mji-eE.js";import"./FloatingPortalLite-Dkk4UGAI.js";import"./useRender-QVDTRp8E.js";import"./paperclip-CEQh3OAm.js";import"./plus-86Qtu7Bb.js";import"./book-open-C22Hslle.js";import"./book-CY32YyCN.js";import"./textarea-Dl0wYCq4.js";import"./menu-parts-Bs80cjtN.js";import"./chevron-right-GCE3adWI.js";import"./circle-DWzTEMZO.js";import"./MenuSubmenuTrigger-DMOScXx0.js";import"./useTriggerSwitchTransition-D83xfk-p.js";import"./getHighlightReason-xq6RFhij.js";import"./Separator-Bt_kPbcL.js";import"./input-D6Be3vWx.js";import"./Input-BfqPeUfE.js";import"./MenuList-BcWdej_w.js";import"./CompositeItem-BE9864se.js";import"./useCompositeItem-BtqDSF1V.js";import"./useTriggerFocusGuards-C6e1WF-a.js";import"./filter-DJblRtJz.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-Bblpp_Xh.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
