import{j as s}from"./iframe-i7J4H0i-.js";import{B as e}from"./button-5wP4qFcy.js";import{P as u}from"./pencil-DxWZsYjo.js";import{P as t}from"./plus-Bcj5y8I8.js";import{T as x}from"./trash-2-Dc13y9iS.js";import{C as B}from"./check-fA2YdcSr.js";import{X as f}from"./x-CarLLnaM.js";import{S as g}from"./sparkle-dXNtqCHV.js";import{M as z}from"./message-square-3YBqTXaE.js";import"./preload-helper-PPVm8Dsz.js";import"./indicator-D4NjC0uu.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-D3baDISc.js";import"./useButton-CcGZA7hR.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BEGvrGLH.js";import"./useRenderElement-C_4Sdob6.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BeAwM5VX.js";import"./createLucideIcon-CTOGTvxC.js";const b=["action","destructive","function","proxy-ai","accent-purple","accent-golden"],h=["primary","secondary","tertiary","ghost","link"],v=["xsmall","small","medium","regular","large"],j=["xxsmall",...v],G={title:"Design System Package/Button",component:e,parameters:{controls:{include:["children","intent","emphasis","size","iconOnly","loading","disabled","shape","iconSize","iconTone","indicator"]}},args:{children:"Save",intent:"action",emphasis:"primary",size:"medium",iconOnly:!1,loading:!1,disabled:!1},argTypes:{children:{control:"text"},intent:{control:"select",options:b},emphasis:{control:"select",options:h},size:{control:"select",options:j},iconOnly:{control:"boolean"},loading:{control:"boolean"},disabled:{control:"boolean"},shape:{control:"select",options:["default","circle"]},iconSize:{control:"select",options:["default","medium","large"]},iconTone:{control:"select",options:["default","action"]},indicator:{control:{type:"select",labels:{false:"None",true:"Dot"}},options:[!1,3,"99+",!0]}}},o={},r={render:()=>s.jsx("div",{className:"pf-button-story-stack",children:["Project name","Project description"].map(n=>s.jsxs("div",{"data-pf-button-reveal-group":"",className:"pf-button-story-row",children:[n,s.jsx(e,{revealOnHover:!0,emphasis:"ghost",size:"xxsmall",iconOnly:!0,"aria-label":`Edit ${n.toLowerCase()}`,children:s.jsx(u,{"aria-hidden":"true"})})]},n))})},i={render:()=>s.jsx("div",{className:"pf-button-story-grid",children:b.flatMap(n=>h.map(y=>s.jsx(e,{intent:n,emphasis:y,children:n},`${n}-${y}`)))})},l={render:()=>s.jsxs("div",{className:"pf-button-story-row",children:[v.map(n=>s.jsx(e,{size:n,children:n},n)),j.map(n=>s.jsx(e,{size:n,iconOnly:!0,"aria-label":n,children:s.jsx(t,{})},`icon-${n}`))]})},w=h.filter(n=>n!=="link"),c={render:()=>s.jsx("div",{className:"pf-button-story-stack",children:w.map(n=>s.jsxs("div",{className:"pf-button-story-row",children:[s.jsx(e,{emphasis:n,children:"Rest"}),s.jsx(e,{emphasis:n,"data-preview-state":"hover",children:"Hover"}),s.jsx(e,{emphasis:n,"data-preview-state":"pressed",children:"Pressed"}),s.jsx(e,{emphasis:n,disabled:!0,children:"Disabled"}),s.jsx(e,{emphasis:n,loading:!0,children:"Loading"})]},n))})},d={render:()=>s.jsxs("div",{className:"pf-button-story-row",children:[s.jsx(e,{emphasis:"ghost",iconOnly:!0,shape:"circle","aria-label":"Circle",children:s.jsx(t,{})}),s.jsx(e,{emphasis:"ghost",iconOnly:!0,iconSize:"medium","aria-label":"20px",children:s.jsx(t,{})}),s.jsx(e,{emphasis:"ghost",iconOnly:!0,iconSize:"large","aria-label":"24px",children:s.jsx(t,{})}),s.jsx(e,{emphasis:"ghost",iconOnly:!0,iconTone:"action","aria-label":"Action",children:s.jsx(t,{})}),s.jsx(e,{emphasis:"tertiary",size:"small",iconOnly:!0,indicator:3,"aria-label":"Filters, 3 applied",children:s.jsx(t,{})}),s.jsx(e,{emphasis:"tertiary",indicator:!0,"aria-label":"Filters, new",children:"Filters"})]})},p={render:()=>s.jsx("div",{className:"pf-button-story-row",children:["link","tertiary"].map(n=>s.jsxs("span",{className:"pf-button-story-row",children:[s.jsx(e,{emphasis:n,render:s.jsx("a",{href:"#docs"}),nativeButton:!1,children:"Docs"}),s.jsx(e,{emphasis:n,render:s.jsx("a",{href:"#docs"}),nativeButton:!1,disabled:!0,children:"Docs disabled"})]},n))})},m={render:()=>s.jsxs("div",{className:"pf-button-story-stack",children:[s.jsxs("div",{className:"pf-button-story-row",children:[s.jsx("span",{children:"AddButton soft"}),s.jsxs(e,{emphasis:"secondary",size:"small",children:[s.jsx(t,{})," Add"]})]}),s.jsxs("div",{className:"pf-button-story-row",children:[s.jsx("span",{children:"AddButton block md / sm"}),s.jsxs(e,{size:"medium",children:[s.jsx(t,{})," Add"]}),s.jsxs(e,{size:"small",children:[s.jsx(t,{})," Add"]})]}),s.jsxs("div",{className:"pf-button-story-row",children:[s.jsx("span",{children:"IconButton ghost"}),s.jsx(e,{emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"IconButton ghost",children:s.jsx(u,{})})]}),s.jsxs("div",{className:"pf-button-story-row",children:[s.jsx("span",{children:"IconButton soft"}),s.jsx(e,{emphasis:"secondary",size:"small",iconOnly:!0,"aria-label":"IconButton soft",children:s.jsx(u,{})})]}),s.jsxs("div",{className:"pf-button-story-row",children:[s.jsx("span",{children:"IconButton danger"}),s.jsx(e,{intent:"destructive",emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"IconButton danger",children:s.jsx(x,{})})]}),s.jsxs("div",{className:"pf-button-story-row",children:[s.jsx("span",{children:"RowActions"}),s.jsx(e,{emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"RowActions edit",children:s.jsx(u,{})}),s.jsx(e,{intent:"destructive",emphasis:"ghost",size:"small",iconOnly:!0,"aria-label":"RowActions delete",children:s.jsx(x,{})})]}),s.jsxs("div",{className:"pf-button-story-row",children:[s.jsx("span",{children:"CommitActions save / cancel"}),s.jsx(e,{size:"xsmall",iconOnly:!0,"aria-label":"CommitActions save",children:s.jsx(B,{})}),s.jsx(e,{intent:"destructive",emphasis:"secondary",size:"xsmall",iconOnly:!0,"aria-label":"CommitActions cancel",children:s.jsx(f,{})})]})]})},a={render:()=>s.jsxs("div",{className:"pf-button-story-row",children:[s.jsxs(e,{intent:"proxy-ai",emphasis:"secondary",size:"small",children:[s.jsx(g,{"aria-hidden":"true"})," Another concept"]}),s.jsxs(e,{intent:"proxy-ai",emphasis:"primary",size:"small",children:[s.jsx(z,{"aria-hidden":"true"})," Start chat"]})]})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-stack">
      {["Project name", "Project description"].map(label => <div key={label} data-pf-button-reveal-group="" className="pf-button-story-row">
          {label}
          <Button revealOnHover emphasis="ghost" size="xxsmall" iconOnly aria-label={\`Edit \${label.toLowerCase()}\`}>
            <Pencil aria-hidden="true" />
          </Button>
        </div>)}
    </div>
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-grid">
      {intents.flatMap(intent => emphases.map(emphasis => <Button key={\`\${intent}-\${emphasis}\`} intent={intent} emphasis={emphasis}>
            {intent}
          </Button>))}
    </div>
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      {textSizes.map(size => <Button key={size} size={size}>
          {size}
        </Button>)}
      {sizes.map(size => <Button key={\`icon-\${size}\`} size={size} iconOnly aria-label={size}>
          <Plus />
        </Button>)}
    </div>
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-button-story-row">
      <Button intent="proxy-ai" emphasis="secondary" size="small">
        <Sparkle aria-hidden="true" /> Another concept
      </Button>
      <Button intent="proxy-ai" emphasis="primary" size="small">
        <MessageSquare aria-hidden="true" /> Start chat
      </Button>
    </div>
}`,...a.parameters?.docs?.source},description:{story:"Compare the secondary action with the primary AI treatment on the current theme.",...a.parameters?.docs?.description}}};const J=["Playground","EditOnHover","Matrix","Sizes","States","IconOptions","Links","V1Replacements","SecondaryAIAction"];export{r as EditOnHover,d as IconOptions,p as Links,i as Matrix,o as Playground,a as SecondaryAIAction,l as Sizes,c as States,m as V1Replacements,J as __namedExportsOrder,G as default};
