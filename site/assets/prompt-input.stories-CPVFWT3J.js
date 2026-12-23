import{j as e,r as g}from"./iframe-K1R4CZVx.js";import{A as h}from"./ai-composer-attachment-chip-BY5IkwOR.js";import{P as m,d as v,b as c,c as l,a as y}from"./prompt-input-CHa3civQ.js";import{B as d}from"./button-Ch3YhtWe.js";import{A as u}from"./arrow-up-9YeLTuG_.js";import{T as f}from"./text-CxvYGJwF.js";import{F as w}from"./file-text-DyDwRsqA.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-BDyhv6I4.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-Bp09pMrS.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BkWTmBDB.js";import"./ReactStore-s7IYDL4T.js";import"./index-CT-DsFpN.js";import"./index-BoTPHO1j.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D8LWbB_E.js";import"./useIsoLayoutEffect-Ui0tavza.js";import"./useRenderElement-BopUc8DD.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B1o38HnF.js";import"./with-selector-DoKHu1VW.js";import"./FloatingRootStore-BO5FXFvi.js";import"./useOpenChangeComplete-C4KXyQrK.js";import"./useAnimationFrame-D2IQmd1c.js";import"./useOnMount-BUqiGc4H.js";import"./useTimeout-BP4C7i29.js";import"./useTransitionStatus-DRYyZ2Ur.js";import"./store-DmcBanQr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Dxr83XH1.js";import"./useBaseUiId-D75qQ82V.js";import"./safePolygon-BskZebMG.js";import"./useFocus-kfjoOp4B.js";import"./usePopupHandleStore-BwcIJwNQ.js";import"./FloatingPortalLite-CnjvBG62.js";import"./usePositioner-CzVWhKvX.js";import"./DirectionContext-DqzhWl7E.js";import"./textarea-CFhpbPnI.js";/* empty css                    */import"./loader-circle-S_WldxT7.js";import"./createLucideIcon-DRdgpoQP.js";import"./sparkle-CfTX2R0T.js";import"./plus-B_eMTu8w.js";import"./sparkles-BCRP0k4V.js";import"./indicator-C0zDjy0c.js";import"./Button-C7d2TF4Z.js";import"./useButton-BPGCWeRx.js";import"./useRender-D6xiNMxE.js";const{expect:i,userEvent:p,within:b}=__STORYBOOK_MODULE_TEST__;function B(a){const[t,o]=g.useState("");return e.jsx("div",{className:"pf-prompt-input-story",children:e.jsxs(m,{...a,value:t,onValueChange:o,children:[e.jsx(y,{"aria-label":"Ask a question",placeholder:"Ask"}),e.jsx(c,{children:e.jsx(l,{tooltip:"Send",children:e.jsx(d,{emphasis:"primary",size:"small",iconOnly:!0,"aria-label":"Send",onClick:a.onSubmit,children:e.jsx(u,{})})})})]})})}const Ie={title:"Design System Package/Prompt Input",component:m,parameters:{controls:{include:["appearance","disabled","actionsDisabled","isLoading"]}},args:{appearance:"default",disabled:!1,actionsDisabled:!1,isLoading:!1,children:null},argTypes:{appearance:{control:"inline-radio",options:["default","composer","workspace"]},disabled:{control:"boolean"},actionsDisabled:{control:"boolean"},isLoading:{control:"boolean"}},render:a=>e.jsx(B,{...a})},s={},r={args:{appearance:"workspace"},render:({appearance:a,disabled:t,actionsDisabled:o,isLoading:x})=>e.jsx("div",{className:"pf-prompt-input-story",children:e.jsxs(m,{appearance:a,disabled:t,isLoading:x,actionsDisabled:o,children:[e.jsx(v,{children:e.jsx("div",{role:"textbox","aria-label":"Image prompt","aria-multiline":"true","aria-disabled":t,contentEditable:!t,suppressContentEditableWarning:!0,children:"Tomato soup in a can"})}),e.jsx(c,{children:e.jsx(l,{tooltip:"Generate image set",children:e.jsx(d,{emphasis:"primary",iconOnly:!0,"aria-label":"Generate image set",children:e.jsx(u,{})})})})]})}),play:async({canvasElement:a})=>{const t=b(a),o=t.getByRole("textbox",{name:"Image prompt"});await p.click(o),await i(o).toHaveFocus(),await p.tab(),await i(t.getByRole("button",{name:"Generate image set"})).toHaveFocus()}},n={render:()=>e.jsx(h,{icon:e.jsx(w,{}),children:e.jsx(f,{variant:"body-compact",tone:"muted",lines:1,children:"Beverage brief.pdf"})}),play:async({canvasElement:a})=>{const t=b(a),o=t.getByText("Beverage brief.pdf");await p.hover(o),await i(o).toBeVisible(),await i(t.queryByRole("button")).toBeNull(),await i(t.queryByRole("link")).toBeNull()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "workspace"
  },
  render: ({
    appearance,
    disabled,
    actionsDisabled,
    isLoading
  }) => <div className="pf-prompt-input-story">
      <PromptInput appearance={appearance} disabled={disabled} isLoading={isLoading} actionsDisabled={actionsDisabled}>
        <PromptInputEditor>
          <div role="textbox" aria-label="Image prompt" aria-multiline="true" aria-disabled={disabled} contentEditable={!disabled} suppressContentEditableWarning>
            Tomato soup in a can
          </div>
        </PromptInputEditor>
        <PromptInputActions>
          <PromptInputAction tooltip="Generate image set">
            <Button emphasis="primary" iconOnly aria-label="Generate image set">
              <ArrowUp />
            </Button>
          </PromptInputAction>
        </PromptInputActions>
      </PromptInput>
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const editor = canvas.getByRole("textbox", {
      name: "Image prompt"
    });
    await userEvent.click(editor);
    await expect(editor).toHaveFocus();
    await userEvent.tab();
    await expect(canvas.getByRole("button", {
      name: "Generate image set"
    })).toHaveFocus();
  }
}`,...r.parameters?.docs?.source},description:{story:"Use the editor slot for a host-owned editable region with no inset of its own.",...r.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <AIComposerAttachmentChip icon={<FileText />}>
      <Text variant="body-compact" tone="muted" lines={1}>
        Beverage brief.pdf
      </Text>
    </AIComposerAttachmentChip>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const label = canvas.getByText("Beverage brief.pdf");
    await userEvent.hover(label);
    await expect(label).toBeVisible();
    await expect(canvas.queryByRole("button")).toBeNull();
    await expect(canvas.queryByRole("link")).toBeNull();
  }
}`,...n.parameters?.docs?.source},description:{story:"This chip is a label. Hover feedback belongs to the individual actions.",...n.parameters?.docs?.description}}};const Ae=["Playground","Workspace","AttachmentLabel"];export{n as AttachmentLabel,s as Playground,r as Workspace,Ae as __namedExportsOrder,Ie as default};
