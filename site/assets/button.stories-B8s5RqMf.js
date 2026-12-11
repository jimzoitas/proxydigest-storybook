import{j as e,r as k}from"./iframe-BaHxLDyn.js";import{B as n}from"./button-DOpyNWxF.js";import{P as g}from"./pencil-IH_8Pq9u.js";import{P as a}from"./plus-TtlnvYqQ.js";import{T as C}from"./trash-2-DtUVpAKt.js";import{C as E}from"./check-BiSRIR4i.js";import{X as I}from"./x-mRFUA-0z.js";import{S as P}from"./sparkle-C2vBAqol.js";import{M as T}from"./message-square-MGSlqyNC.js";import{S as D,a as L,b as H,c as M,f as F}from"./select-DyyNIKZQ.js";import"./preload-helper-PPVm8Dsz.js";import"./indicator-CwlPJxjo.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-4a-wU9PJ.js";import"./useButton-DuY-3va6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Btq2XAFZ.js";import"./useRenderElement-hxtVL_gF.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B8cPouG_.js";import"./createLucideIcon-D025h-zU.js";/* empty css                    */import"./chevron-down-D-E33XJL.js";import"./floating-BNEmHnI0.js";import"./icon-D2bzlmKP.js";import"./SelectSeparator-D-WCXqZ2.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BUVdzi-g.js";import"./reason-parts-B-TgRDaL.js";import"./FloatingRootStore-DArZkkog.js";import"./useOpenChangeComplete-DmfzNaV9.js";import"./index-CgrjELQy.js";import"./index-7y2eobVw.js";import"./useAnimationFrame-BKGXsTmX.js";import"./useOnMount-SNFFyrO6.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CquZl_lo.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-9JMMWinK.js";import"./with-selector-CkzY2M-7.js";import"./useTimeout-BwWqXscp.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CoVTcmVX.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BLUQjI9N.js";import"./useValueAsRef-lMeEonKZ.js";import"./useSetFieldFocused-xLvVKXvX.js";import"./useBaseUiId-BGsVXsQm.js";import"./getPseudoElementBounds-CD9vpD6U.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-028Mc-Gg.js";import"./useOpenInteractionType-C6a26OTB.js";import"./useTypeahead-BRCPqKxz.js";import"./inertValue-rAut5wia.js";import"./CompositeList-B2jRSNs-.js";import"./useCompositeListItem-DxNLOO7c.js";import"./usePositioner-BJv2kAkx.js";import"./DirectionContext-BDdsvN_Z.js";import"./useAnchoredPopupScrollLock-Cws42siW.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-Do3-SGEV.js";import"./composite-DrRmP47D.js";import"./CSPContext-B0OtpqRb.js";const{expect:s,userEvent:w,waitFor:z,within:O}=__STORYBOOK_MODULE_TEST__,A=["action","destructive","function","proxy-ai","accent-purple","accent-golden"],S=["primary","secondary","tertiary","ghost","link"],N=["xsmall","small","medium","regular","large"],R=["xxsmall",...N],nt={title:"Design System Package/Button",component:n,parameters:{controls:{include:["children","intent","emphasis","size","iconOnly","loading","disabled","shape","iconSize","iconTone","indicator"]}},args:{children:"Save",intent:"action",emphasis:"primary",size:"medium",iconOnly:!1,loading:!1,disabled:!1},argTypes:{children:{control:"text"},intent:{control:"select",options:A},emphasis:{control:"select",options:S},size:{control:"select",options:R},iconOnly:{control:"boolean"},loading:{control:"boolean"},disabled:{control:"boolean"},shape:{control:"select",options:["default","circle"]},iconSize:{control:"select",options:["default","medium","large"]},iconTone:{control:"select",options:["default","action"]},indicator:{control:{type:"select",labels:{false:"None",true:"Dot"}},options:[!1,3,"99+",!0]}}},p={},m={render:()=>e.jsx("div",{className:"pf-button-story-stack",children:["Project name","Project description"].map(t=>e.jsxs("div",{"data-pf-button-reveal-group":"",className:"pf-button-story-row",children:[t,e.jsx(n,{revealOnHover:!0,emphasis:"ghost",size:"xxsmall",iconOnly:!0,"aria-label":`Edit ${t.toLowerCase()}`,children:e.jsx(g,{"aria-hidden":"true"})})]},t))})},u={render:()=>e.jsx("div",{className:"pf-button-story-grid",children:A.flatMap(t=>S.map(r=>e.jsx(n,{intent:t,emphasis:r,children:t},`${t}-${r}`)))})},h={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[N.map(t=>e.jsx(n,{size:t,children:t},t)),R.map(t=>e.jsx(n,{size:t,iconOnly:!0,"aria-label":t,children:e.jsx(a,{})},`icon-${t}`))]})},_=S.filter(t=>t!=="link"),y={render:()=>e.jsx("div",{className:"pf-button-story-stack",children:_.map(t=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:t,children:"Rest"}),e.jsx(n,{emphasis:t,"data-preview-state":"hover",children:"Hover"}),e.jsx(n,{emphasis:t,"data-preview-state":"pressed",children:"Pressed"}),e.jsx(n,{emphasis:t,disabled:!0,children:"Disabled"}),e.jsx(n,{emphasis:t,loading:!0,children:"Loading"})]},t))})};function $(){const t=k.useId(),[r,i]=k.useState(null);return e.jsxs("div",{className:"pf-button-story-row",children:[e.jsxs("div",{children:[e.jsx("span",{id:t,children:"Organisation role"}),e.jsxs(D,{items:[{value:"editor",label:"Editor"}],value:r,onValueChange:i,children:[e.jsx(L,{"aria-labelledby":t,children:e.jsx(H,{placeholder:"Select a role"})}),e.jsx(M,{children:e.jsx(F,{value:"editor",children:"Editor"})})]})]}),e.jsxs(n,{emphasis:"tertiary",disabled:!r,onClick:()=>i(null),children:[e.jsx(a,{"aria-hidden":"true"}),"Add Role"]})]})}const b={render:()=>e.jsx($,{}),play:async({canvasElement:t})=>{const r=O(t),i=r.getByRole("combobox",{name:"Organisation role"}),o=r.getByRole("button",{name:"Add Role"});await s(o).toBeDisabled();const l=getComputedStyle(o).color,j=getComputedStyle(o).borderTopColor,d=o.querySelector("svg");if(!d)throw new Error("Missing Add Role icon");const f=o.getClientRects().length>0;f&&(await s(j).not.toBe(l),await s(getComputedStyle(d).stroke).toBe(l)),await w.click(i),await w.click(await O(t.ownerDocument.body).findByRole("option",{name:"Editor"})),await s(i).toHaveTextContent("Editor"),await s(o).toBeEnabled(),f&&await z(()=>{s(getComputedStyle(o).color).not.toBe(l),s(getComputedStyle(o).borderTopColor).not.toBe(j),s(getComputedStyle(d).stroke).toBe(getComputedStyle(o).color)}),await w.click(o),await s(i).toHaveTextContent("Select a role"),await s(o).toBeDisabled(),f&&await z(()=>{s(getComputedStyle(o).color).toBe(l),s(getComputedStyle(o).borderTopColor).toBe(j),s(getComputedStyle(d).stroke).toBe(l)})}},x={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:"ghost",iconOnly:!0,shape:"circle","aria-label":"Circle",children:e.jsx(a,{})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,iconSize:"medium","aria-label":"20px",children:e.jsx(a,{})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,iconSize:"large","aria-label":"24px",children:e.jsx(a,{})}),e.jsx(n,{emphasis:"ghost",iconOnly:!0,iconTone:"action","aria-label":"Action",children:e.jsx(a,{})}),e.jsx(n,{emphasis:"tertiary",size:"small",iconOnly:!0,indicator:3,"aria-label":"Filters, 3 applied",children:e.jsx(a,{})}),e.jsx(n,{emphasis:"tertiary",indicator:!0,"aria-label":"Filters, new",children:"Filters"})]})},B={render:()=>e.jsx("div",{className:"pf-button-story-row",children:["link","tertiary"].map(t=>e.jsxs("span",{className:"pf-button-story-row",children:[e.jsx(n,{emphasis:t,render:e.jsx("a",{href:"#docs"}),nativeButton:!1,children:"Docs"}),e.jsx(n,{emphasis:t,render:e.jsx("a",{href:"#docs"}),nativeButton:!1,disabled:!0,children:"Docs disabled"})]},t))})},v={render:()=>e.jsxs("div",{className:"pf-button-story-stack",children:[e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"AddButton soft"}),e.jsxs(n,{emphasis:"secondary",size:"small",children:[e.jsx(a,{})," Add"]})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"AddButton block md / sm"}),e.jsxs(n,{size:"medium",children:[e.jsx(a,{})," Add"]}),e.jsxs(n,{size:"small",children:[e.jsx(a,{})," Add"]})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton ghost"}),e.jsx(n,{emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"IconButton ghost",children:e.jsx(g,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton soft"}),e.jsx(n,{emphasis:"secondary",size:"small",iconOnly:!0,"aria-label":"IconButton soft",children:e.jsx(g,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"IconButton danger"}),e.jsx(n,{intent:"destructive",emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"IconButton danger",children:e.jsx(C,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"RowActions"}),e.jsx(n,{emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"RowActions edit",children:e.jsx(g,{})}),e.jsx(n,{intent:"destructive",emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"RowActions delete",children:e.jsx(C,{})})]}),e.jsxs("div",{className:"pf-button-story-row",children:[e.jsx("span",{children:"CommitActions save / cancel"}),e.jsx(n,{size:"xsmall",iconOnly:!0,"aria-label":"CommitActions save",children:e.jsx(E,{})}),e.jsx(n,{intent:"destructive",emphasis:"secondary",size:"xsmall",iconOnly:!0,"aria-label":"CommitActions cancel",children:e.jsx(I,{})})]})]})},c={render:()=>e.jsxs("div",{className:"pf-button-story-row",children:[e.jsxs(n,{intent:"proxy-ai",emphasis:"secondary",size:"small",children:[e.jsx(P,{"aria-hidden":"true"})," Another concept"]}),e.jsxs(n,{intent:"proxy-ai",emphasis:"primary",size:"small",children:[e.jsx(T,{"aria-hidden":"true"})," Start chat"]})]})};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-stack">
      {["Project name", "Project description"].map(label => <div key={label} data-pf-button-reveal-group="" className="pf-button-story-row">
          {label}
          <Button revealOnHover emphasis="ghost" size="xxsmall" iconOnly aria-label={\`Edit \${label.toLowerCase()}\`}>
            <Pencil aria-hidden="true" />
          </Button>
        </div>)}
    </div>
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-grid">
      {intents.flatMap(intent => emphases.map(emphasis => <Button key={\`\${intent}-\${emphasis}\`} intent={intent} emphasis={emphasis}>
            {intent}
          </Button>))}
    </div>
}`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      {textSizes.map(size => <Button key={size} size={size}>
          {size}
        </Button>)}
      {sizes.map(size => <Button key={\`icon-\${size}\`} size={size} iconOnly aria-label={size}>
          <Plus />
        </Button>)}
    </div>
}`,...h.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-stack">
      {stateEmphases.map(emphasis => <div className="pf-button-story-row" key={emphasis}>
          <Button emphasis={emphasis}>Rest</Button>
          <Button emphasis={emphasis} data-preview-state="hover">
            Hover
          </Button>
          <Button emphasis={emphasis} data-preview-state="pressed">
            Pressed
          </Button>
          <Button emphasis={emphasis} disabled>
            Disabled
          </Button>
          <Button emphasis={emphasis} loading>
            Loading
          </Button>
        </div>)}
    </div>
}`,...y.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <AddRoleExample />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const picker = canvas.getByRole("combobox", {
      name: "Organisation role"
    });
    const button = canvas.getByRole("button", {
      name: "Add Role"
    });
    await expect(button).toBeDisabled();
    const disabledInk = getComputedStyle(button).color;
    const disabledBorder = getComputedStyle(button).borderTopColor;
    const icon = button.querySelector("svg");
    if (!icon) throw new Error("Missing Add Role icon");
    // Portable stories in jsdom exercise the interaction without the CSS cascade.
    const hasLayout = button.getClientRects().length > 0;
    if (hasLayout) {
      await expect(disabledBorder).not.toBe(disabledInk);
      await expect(getComputedStyle(icon).stroke).toBe(disabledInk);
    }
    await userEvent.click(picker);
    await userEvent.click(await within(canvasElement.ownerDocument.body).findByRole("option", {
      name: "Editor"
    }));
    await expect(picker).toHaveTextContent("Editor");
    await expect(button).toBeEnabled();
    if (hasLayout) {
      await waitFor(() => {
        expect(getComputedStyle(button).color).not.toBe(disabledInk);
        expect(getComputedStyle(button).borderTopColor).not.toBe(disabledBorder);
        expect(getComputedStyle(icon).stroke).toBe(getComputedStyle(button).color);
      });
    }
    await userEvent.click(button);
    await expect(picker).toHaveTextContent("Select a role");
    await expect(button).toBeDisabled();
    if (hasLayout) {
      await waitFor(() => {
        expect(getComputedStyle(button).color).toBe(disabledInk);
        expect(getComputedStyle(button).borderTopColor).toBe(disabledBorder);
        expect(getComputedStyle(icon).stroke).toBe(disabledInk);
      });
    }
  }
}`,...b.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      <Button emphasis="ghost" iconOnly shape="circle" aria-label="Circle">
        <Plus />
      </Button>
      <Button emphasis="ghost" iconOnly iconSize="medium" aria-label="20px">
        <Plus />
      </Button>
      <Button emphasis="ghost" iconOnly iconSize="large" aria-label="24px">
        <Plus />
      </Button>
      <Button emphasis="ghost" iconOnly iconTone="action" aria-label="Action">
        <Plus />
      </Button>
      <Button emphasis="tertiary" size="small" iconOnly indicator={3} aria-label="Filters, 3 applied">
        <Plus />
      </Button>
      <Button emphasis="tertiary" indicator aria-label="Filters, new">
        Filters
      </Button>
    </div>
}`,...x.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      {(["link", "tertiary"] as const).map(emphasis => <span className="pf-button-story-row" key={emphasis}>
          <Button emphasis={emphasis} render={<a href="#docs" />} nativeButton={false}>
            Docs
          </Button>
          <Button emphasis={emphasis} render={<a href="#docs" />} nativeButton={false} disabled>
            Docs disabled
          </Button>
        </span>)}
    </div>
}`,...B.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-stack">
      <div className="pf-button-story-row">
        <span>AddButton soft</span>
        <Button emphasis="secondary" size="small">
          <Plus /> Add
        </Button>
      </div>
      <div className="pf-button-story-row">
        <span>AddButton block md / sm</span>
        <Button size="medium">
          <Plus /> Add
        </Button>
        <Button size="small">
          <Plus /> Add
        </Button>
      </div>
      <div className="pf-button-story-row">
        <span>IconButton ghost</span>
        <Button emphasis="ghost" size="small" iconOnly aria-label="IconButton ghost">
          <Pencil />
        </Button>
      </div>
      <div className="pf-button-story-row">
        <span>IconButton soft</span>
        <Button emphasis="secondary" size="small" iconOnly aria-label="IconButton soft">
          <Pencil />
        </Button>
      </div>
      <div className="pf-button-story-row">
        <span>IconButton danger</span>
        <Button intent="destructive" emphasis="ghost" size="small" iconOnly aria-label="IconButton danger">
          <Trash2 />
        </Button>
      </div>
      <div className="pf-button-story-row">
        <span>RowActions</span>
        <Button emphasis="ghost" size="small" iconOnly aria-label="RowActions edit">
          <Pencil />
        </Button>
        <Button intent="destructive" emphasis="ghost" size="small" iconOnly aria-label="RowActions delete">
          <Trash2 />
        </Button>
      </div>
      <div className="pf-button-story-row">
        <span>CommitActions save / cancel</span>
        <Button size="xsmall" iconOnly aria-label="CommitActions save">
          <Check />
        </Button>
        <Button intent="destructive" emphasis="secondary" size="xsmall" iconOnly aria-label="CommitActions cancel">
          <X />
        </Button>
      </div>
    </div>
}`,...v.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      <Button intent="proxy-ai" emphasis="secondary" size="small">
        <Sparkle aria-hidden="true" /> Another concept
      </Button>
      <Button intent="proxy-ai" emphasis="primary" size="small">
        <MessageSquare aria-hidden="true" /> Start chat
      </Button>
    </div>
}`,...c.parameters?.docs?.source},description:{story:"Compare the secondary action with the primary AI treatment on the current theme.",...c.parameters?.docs?.description}}};const ot=["Playground","EditOnHover","Matrix","Sizes","States","AddRole","IconOptions","Links","V1Replacements","SecondaryAIAction"];export{b as AddRole,m as EditOnHover,x as IconOptions,B as Links,u as Matrix,p as Playground,c as SecondaryAIAction,h as Sizes,y as States,v as V1Replacements,ot as __namedExportsOrder,nt as default};
