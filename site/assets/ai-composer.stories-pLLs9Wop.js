import{j as e,r as m}from"./iframe-D4FN-dFz.js";import{A as v,a as B,b as C}from"./ai-composer-D2hIoRYt.js";import{P as R,a as E,b as k}from"./prompt-input-CR_tzPXy.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-CxSnh4th.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CzWPDqGO.js";import"./indicator-fxK7_SGQ.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-pzkTBh4E.js";import"./useButton-C4T2Vj-P.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CYmnBHZB.js";import"./useRenderElement-JJiiO2Gq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-OJuAKomK.js";import"./createLucideIcon-fEdrQZyt.js";import"./square-CDAezo86.js";import"./arrow-up-6JgSq3ZH.js";import"./select-DtQfPlGY.js";/* empty css                    */import"./chevron-down-BCL4SIhS.js";import"./floating-BNEmHnI0.js";import"./check-BmdyeBoV.js";import"./icon-DYpkGiPU.js";import"./SelectSeparator-ygwkwXZc.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-nUNlKBWJ.js";import"./reason-parts-BFgLoe3v.js";import"./FloatingRootStore-lbwKER38.js";import"./useOpenChangeComplete-CKQO99Gy.js";import"./index-8QkxZiPn.js";import"./index-BcOO-J27.js";import"./useAnimationFrame-BRrNyAFQ.js";import"./useOnMount-CFN17OAg.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-C-9yXa-g.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C_sGlBK3.js";import"./with-selector-BeeEGVu8.js";import"./useTimeout-pySOVBKV.js";import"./useTransitionStatus-Byvs-D6x.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BExpQlMf.js";import"./useValueAsRef-BdtEkinx.js";import"./useSetFieldFocused-NYPfN9gT.js";import"./useBaseUiId-gNOCGpCa.js";import"./getPseudoElementBounds-CdORLUCZ.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CIFlIzDu.js";import"./useOpenInteractionType-DSggwbmX.js";import"./useTypeahead-BaMVwzfd.js";import"./inertValue-CQxrzhjj.js";import"./CompositeList-CngpLMJj.js";import"./useCompositeListItem-DHwoEFeT.js";import"./usePositioner-iIdHE0GC.js";import"./DirectionContext-Cq8s09aO.js";import"./useAnchoredPopupScrollLock-koo9sJH8.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DiAoZypr.js";import"./composite-DrRmP47D.js";import"./CSPContext-BkUx6cMf.js";import"./sparkles-BhE8o9if.js";import"./text-CWWa2Q4u.js";import"./tooltip-BQgvrdgN.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-CgnxL2Qi.js";import"./store-RUHm2yij.js";import"./safePolygon-8q-1VGhh.js";import"./useFocus-Cqm5jEAU.js";import"./usePopupHandleStore-4Pph2baW.js";import"./FloatingPortalLite-C4Mw7jmb.js";import"./useRender-R1qBodfu.js";import"./paperclip-D2epSMY-.js";import"./plus-C8jt9Spm.js";import"./book-open-C0DqjOOl.js";import"./book-Ci5j1FVE.js";import"./textarea-3z-A-oOB.js";import"./menu-parts-hhNWb7-W.js";import"./chevron-right-BuswKcSh.js";import"./circle-C1PMgDb1.js";import"./MenuSubmenuTrigger-CKIzfyYf.js";import"./useTriggerSwitchTransition-Bs-iJrvp.js";import"./getHighlightReason-WDu01k9p.js";import"./Separator-51Vi_RPm.js";import"./input-B4kn0WbE.js";import"./Input-D7Wj2Axw.js";import"./MenuList-GGVodqYX.js";import"./CompositeItem-Cx7HA1E1.js";import"./useCompositeItem-Bc3AvRws.js";import"./useTriggerFocusGuards-BBAWE7QA.js";import"./filter-DQgjkLBp.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DGjVrgE_.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
