import{j as e,r as g}from"./iframe-B69oMrzx.js";import{A as h}from"./ai-composer-attachment-chip-C4jBuM-y.js";import{P as m,d as v,b as c,c as l,a as y}from"./prompt-input-ChzDegEk.js";import{B as d}from"./button-D27z88W2.js";import{A as u}from"./arrow-up-D0Mlxd_h.js";import{T as f}from"./text-BUUXDOMN.js";import{F as w}from"./file-text-BfXgiK1q.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-D8JYyfYd.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-wvwIQ0jY.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-Bx6lSdQg.js";import"./ReactStore-A4ypEhQa.js";import"./index-CV5fMyIf.js";import"./index-D94Nps8l.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B_hpkUhN.js";import"./useIsoLayoutEffect-BGD7jfQk.js";import"./useRenderElement-uvKygCrS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-w8fUjcte.js";import"./with-selector-BPxRF2t4.js";import"./FloatingRootStore-DXyprZmF.js";import"./useOpenChangeComplete-DbTTZdbb.js";import"./useAnimationFrame-Co37yyfz.js";import"./useOnMount-BWVFDxbU.js";import"./useTimeout-B20nLTnV.js";import"./useTransitionStatus-D1q0CDS-.js";import"./store-DrVHfd9m.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-riDCYBAW.js";import"./useBaseUiId-Bo7VP1IA.js";import"./safePolygon-Btba_pLt.js";import"./useFocus-B_bJ5HqB.js";import"./usePopupHandleStore-ByYxxVIc.js";import"./FloatingPortalLite-DOF1UVy0.js";import"./usePositioner-C0vLmpO8.js";import"./DirectionContext-BjzoifhI.js";import"./textarea-D7D3qcbg.js";/* empty css                    */import"./loader-circle-BQjRs12D.js";import"./createLucideIcon-Bff3bk32.js";import"./sparkle-D-JcfUYa.js";import"./plus-8SukTSQi.js";import"./sparkles-B3LrtVj7.js";import"./indicator-0tYkSDJy.js";import"./Button-BZqgqhiP.js";import"./useButton-08JcNsG2.js";import"./useRender-Qc0Dfvpw.js";const{expect:i,userEvent:p,within:b}=__STORYBOOK_MODULE_TEST__;function B(a){const[t,o]=g.useState("");return e.jsx("div",{className:"pf-prompt-input-story",children:e.jsxs(m,{...a,value:t,onValueChange:o,children:[e.jsx(y,{"aria-label":"Ask a question",placeholder:"Ask"}),e.jsx(c,{children:e.jsx(l,{tooltip:"Send",children:e.jsx(d,{emphasis:"primary",size:"small",iconOnly:!0,"aria-label":"Send",onClick:a.onSubmit,children:e.jsx(u,{})})})})]})})}const Ie={title:"Design System Package/Prompt Input",component:m,parameters:{controls:{include:["appearance","disabled","actionsDisabled","isLoading"]}},args:{appearance:"default",disabled:!1,actionsDisabled:!1,isLoading:!1,children:null},argTypes:{appearance:{control:"inline-radio",options:["default","composer","workspace"]},disabled:{control:"boolean"},actionsDisabled:{control:"boolean"},isLoading:{control:"boolean"}},render:a=>e.jsx(B,{...a})},s={},r={args:{appearance:"workspace"},render:({appearance:a,disabled:t,actionsDisabled:o,isLoading:x})=>e.jsx("div",{className:"pf-prompt-input-story",children:e.jsxs(m,{appearance:a,disabled:t,isLoading:x,actionsDisabled:o,children:[e.jsx(v,{children:e.jsx("div",{role:"textbox","aria-label":"Image prompt","aria-multiline":"true","aria-disabled":t,contentEditable:!t,suppressContentEditableWarning:!0,children:"Tomato soup in a can"})}),e.jsx(c,{children:e.jsx(l,{tooltip:"Generate image set",children:e.jsx(d,{emphasis:"primary",iconOnly:!0,"aria-label":"Generate image set",children:e.jsx(u,{})})})})]})}),play:async({canvasElement:a})=>{const t=b(a),o=t.getByRole("textbox",{name:"Image prompt"});await p.click(o),await i(o).toHaveFocus(),await p.tab(),await i(t.getByRole("button",{name:"Generate image set"})).toHaveFocus()}},n={render:()=>e.jsx(h,{icon:e.jsx(w,{}),children:e.jsx(f,{variant:"body-compact",tone:"muted",lines:1,children:"Beverage brief.pdf"})}),play:async({canvasElement:a})=>{const t=b(a),o=t.getByText("Beverage brief.pdf");await p.hover(o),await i(o).toBeVisible(),await i(t.queryByRole("button")).toBeNull(),await i(t.queryByRole("link")).toBeNull()}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
